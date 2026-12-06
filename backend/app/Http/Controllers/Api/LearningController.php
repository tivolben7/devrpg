<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SubmitQuizRequest;
use App\Models\CatalogLesson;
use App\Services\LessonService;
use App\Services\QuizService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LearningController extends Controller
{
    public function __construct(
        private readonly LessonService $lessons,
        private readonly QuizService $quiz,
    ) {
    }

    public function complete(Request $request, CatalogLesson $lesson): JsonResponse
    {
        return response()->json($this->lessons->complete($request->user(), $lesson->id));
    }

    public function quiz(SubmitQuizRequest $request, CatalogLesson $lesson): JsonResponse
    {
        return response()->json(
            $this->quiz->submit($request->user(), $lesson->id, $request->validated('answers')),
        );
    }
}
