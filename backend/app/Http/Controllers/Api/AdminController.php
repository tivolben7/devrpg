<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ActivityEntry;
use App\Models\CatalogLesson;
use App\Models\CatalogSkill;
use App\Models\ExerciseAttempt;
use App\Models\LearningProgress;
use App\Models\LessonCompletion;
use App\Models\ProjectProgress;
use App\Models\QuizResult;
use App\Models\Review;
use App\Models\User;
use App\Models\UserAchievement;
use App\Models\UserExperience;
use App\Models\UserSkill;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Illuminate\Validation\ValidationException;

class AdminController extends Controller
{
    /** Сводная статистика платформы. */
    public function overview(): JsonResponse
    {
        $now = now();
        $weekAgo = $now->copy()->subDays(7);
        $monthAgo = $now->copy()->subDays(30);

        $passedPairs = ExerciseAttempt::where('passed', true)->select('user_id', 'exercise_id')->distinct()->get();

        $dailyRegistrations = User::where('created_at', '>=', $now->copy()->subDays(14))
            ->selectRaw('date(created_at) as day, count(*) as total')
            ->groupBy('day')->orderBy('day')->pluck('total', 'day');

        $dailyActivity = ActivityEntry::where('occurred_at', '>=', $now->copy()->subDays(14))
            ->selectRaw('date(occurred_at) as day, count(*) as total')
            ->groupBy('day')->orderBy('day')->pluck('total', 'day');

        return response()->json([
            'users' => [
                'total' => User::count(),
                'admins' => User::where('role', 'admin')->count(),
                'new_last_week' => User::where('created_at', '>=', $weekAgo)->count(),
                'active_today' => User::where('last_seen_at', '>=', $now->copy()->startOfDay())->count(),
                'active_last_week' => User::where('last_seen_at', '>=', $weekAgo)->count(),
                'active_last_month' => User::where('last_seen_at', '>=', $monthAgo)->count(),
            ],
            'learning' => [
                'total_xp' => (int) UserExperience::sum('xp'),
                'average_level' => round((float) UserExperience::avg('level'), 1),
                'lessons_completed' => LessonCompletion::count(),
                'quiz_attempts' => (int) QuizResult::sum('attempts'),
                'exercise_attempts' => ExerciseAttempt::count(),
                'exercise_solutions' => $passedPairs->count(),
                'achievements_unlocked' => UserAchievement::count(),
                'project_stages' => ProjectProgress::all()->sum(fn ($p) => count($p->completed_stages ?? [])),
                'skills_mastered' => UserSkill::where('level', '>=', 2)->count(),
                'reviews_due' => Review::where('due_at', '<=', $now)->count(),
            ],
            'charts' => [
                'registrations' => $dailyRegistrations,
                'activity' => $dailyActivity,
            ],
            'recent_activity' => ActivityEntry::with('user:id,name')
                ->orderByDesc('occurred_at')->limit(12)->get()
                ->map(fn (ActivityEntry $entry) => [
                    'id' => $entry->id,
                    'user' => $entry->user?->name,
                    'type' => $entry->type,
                    'title' => $entry->title,
                    'xp' => $entry->xp,
                    'at' => $entry->occurred_at?->toIso8601String(),
                ]),
        ]);
    }

    /** Список пользователей с учебными показателями. */
    public function users(Request $request): JsonResponse
    {
        $search = trim((string) $request->query('search', ''));
        $query = User::query()
            ->with('experience:id,user_id,xp,level')
            ->withCount('lessonCompletions')
            ->orderByDesc('created_at');

        if ($search !== '') {
            $query->where(fn ($q) => $q->where('name', 'like', "%{$search}%")->orWhere('email', 'like', "%{$search}%"));
        }

        $paginator = $query->paginate(20)->withQueryString();

        $passed = ExerciseAttempt::where('passed', true)
            ->selectRaw('user_id, count(distinct exercise_id) as total')->groupBy('user_id')
            ->pluck('total', 'user_id');
        $achievements = UserAchievement::selectRaw('user_id, count(*) as total')->groupBy('user_id')
            ->pluck('total', 'user_id');
        $lastActivity = ActivityEntry::selectRaw('user_id, max(occurred_at) as last_at')->groupBy('user_id')
            ->pluck('last_at', 'user_id');
        $streaks = LearningProgress::pluck('streak_count', 'user_id');

        return response()->json([
            'data' => collect($paginator->items())->map(fn (User $user) => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'created_at' => $user->created_at?->toIso8601String(),
                'last_seen_at' => $user->last_seen_at?->toIso8601String(),
                'last_activity_at' => $lastActivity[$user->id] ?? null,
                'xp' => (int) ($user->experience->xp ?? 0),
                'level' => (int) ($user->experience->level ?? 1),
                'lessons_completed' => $user->lesson_completions_count,
                'exercises_solved' => (int) ($passed[$user->id] ?? 0),
                'achievements' => (int) ($achievements[$user->id] ?? 0),
                'streak' => (int) ($streaks[$user->id] ?? 0),
            ]),
            'meta' => [
                'current_page' => $paginator->currentPage(),
                'last_page' => $paginator->lastPage(),
                'total' => $paginator->total(),
                'per_page' => $paginator->perPage(),
            ],
        ]);
    }

    /** Подробный профиль пользователя для админа (только чтение прогресса). */
    public function user(User $user): JsonResponse
    {
        $user->load('profile', 'settings', 'experience', 'learningProgress');

        $skills = UserSkill::where('user_id', $user->id)->get();
        $techById = CatalogSkill::pluck('tech', 'id');
        $skillsByLevel = $skills->groupBy('level')->map->count();
        $skillsByTech = $skills->groupBy(fn (UserSkill $skill) => $techById[$skill->skill_id] ?? 'other')->map->count();

        $lessonsByTerritory = LessonCompletion::query()
            ->where('lesson_completions.user_id', $user->id)
            ->join('catalog_lessons', 'catalog_lessons.id', '=', 'lesson_completions.lesson_id')
            ->selectRaw('catalog_lessons.territory_id as territory, count(*) as total')
            ->groupBy('territory')->pluck('total', 'territory');

        $quiz = QuizResult::where('user_id', $user->id)->get()
            ->map(function (QuizResult $result) {
                $lesson = CatalogLesson::find($result->lesson_id);

                return [
                    'lesson' => $lesson?->title ?? $result->lesson_id,
                    'attempts' => $result->attempts,
                    'best' => $result->best_correct,
                    'total' => $result->total,
                    'last_at' => $result->last_at?->toIso8601String(),
                ];
            });

        $projects = ProjectProgress::where('user_id', $user->id)->get()
            ->map(fn (ProjectProgress $progress) => [
                'project_id' => $progress->project_id,
                'completed_stages' => count($progress->completed_stages ?? []),
                'last_at' => $progress->last_at?->toIso8601String(),
            ]);

        $attempts = ExerciseAttempt::where('user_id', $user->id)->get();

        return response()->json([
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'created_at' => $user->created_at?->toIso8601String(),
                'last_seen_at' => $user->last_seen_at?->toIso8601String(),
                'display_name' => $user->profile?->display_name,
                'goal' => $user->profile?->goal,
                'xp' => (int) ($user->experience->xp ?? 0),
                'level' => (int) ($user->experience->level ?? 1),
                'streak' => (int) ($user->learningProgress?->streak_count ?? 0),
                'streak_best' => (int) ($user->learningProgress?->streak_best ?? 0),
                'onboarding_goal' => $user->learningProgress?->onboarding_goal,
            ],
            'skills' => [
                'total' => $skills->count(),
                'by_level' => $skillsByLevel,
                'by_tech' => $skillsByTech,
            ],
            'lessons_by_territory' => $lessonsByTerritory,
            'quiz' => $quiz,
            'projects' => $projects,
            'exercise' => [
                'attempts' => $attempts->count(),
                'passed' => $attempts->where('passed', true)->unique('exercise_id')->count(),
                'hints_used' => (int) $attempts->sum('hints_used'),
                'xp_awarded' => (int) $attempts->sum('xp_awarded'),
            ],
            'activity' => ActivityEntry::where('user_id', $user->id)->orderByDesc('occurred_at')->limit(15)->get()
                ->map(fn (ActivityEntry $entry) => [
                    'type' => $entry->type,
                    'title' => $entry->title,
                    'detail' => $entry->detail,
                    'xp' => $entry->xp,
                    'at' => $entry->occurred_at?->toIso8601String(),
                ]),
            'reviews_due' => Review::where('user_id', $user->id)->where('due_at', '<=', now())->count(),
        ]);
    }

    public function updateRole(Request $request, User $user): JsonResponse
    {
        $data = $request->validate(['role' => ['required', Rule::in(['admin', 'member'])]]);

        if ($user->role === 'admin' && $data['role'] === 'member' && User::where('role', 'admin')->count() <= 1) {
            throw ValidationException::withMessages(['role' => 'Нельзя убрать роль у последнего администратора.']);
        }

        $user->forceFill(['role' => $data['role']])->save();

        return response()->json(['user' => ['id' => $user->id, 'name' => $user->name, 'role' => $user->role]]);
    }

    /**
     * Сброс пароля без почты: генерируем временный пароль, отдаём его один раз,
     * завершаем активные сессии и отзываем токены пользователя.
     */
    public function resetPassword(User $user): JsonResponse
    {
        $password = Str::password(12, symbols: false);
        $user->forceFill(['password' => Hash::make($password)])->save();
        $user->tokens()->delete();
        DB::table('sessions')->where('user_id', $user->id)->delete();

        return response()->json([
            'user' => ['id' => $user->id, 'email' => $user->email],
            'temporary_password' => $password,
            'message' => 'Передай пароль пользователю. Он должен сменить его после входа.',
        ]);
    }
}
