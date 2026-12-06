<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CatalogLesson;
use App\Services\ReviewService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function __construct(private readonly ReviewService $reviews)
    {
    }

    public function answer(Request $request, CatalogLesson $lesson): JsonResponse
    {
        $data = $request->validate(['result' => ['required', 'in:again,hard,good']]);
        $review = $this->reviews->answer($request->user(), $lesson->id, $data['result']);

        return response()->json([
            'lessonId' => $review->lesson_id,
            'dueAt' => $review->due_at?->toIso8601String(),
            'intervalDays' => $review->interval_days,
        ]);
    }
}
