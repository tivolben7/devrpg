<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Achievement;
use App\Models\UserAchievement;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AchievementController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $unlocked = UserAchievement::query()
            ->where('user_achievements.user_id', $request->user()->id)
            ->join('achievements', 'achievements.id', '=', 'user_achievements.achievement_id')
            ->pluck('achievements.key')
            ->flip();

        $items = Achievement::orderBy('id')->get()->map(fn (Achievement $achievement) => [
            'id' => $achievement->key,
            'title' => $achievement->title,
            'description' => $achievement->description,
            'icon' => $achievement->icon,
            'xp' => $achievement->xp,
            'unlocked' => $unlocked->has($achievement->key),
        ]);

        return response()->json(['achievements' => $items]);
    }
}
