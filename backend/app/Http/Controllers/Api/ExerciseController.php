<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SubmitExerciseRequest;
use App\Models\CatalogExercise;
use App\Services\ExerciseService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ExerciseController extends Controller
{
    public function __construct(private readonly ExerciseService $exercises)
    {
    }

    public function hint(Request $request, CatalogExercise $exercise): JsonResponse
    {
        $data = $request->validate(['hintIndex' => ['required', 'integer', 'min:0', 'max:20']]);

        return response()->json($this->exercises->hint($request->user(), $exercise->id, $data['hintIndex']));
    }

    public function submit(SubmitExerciseRequest $request, CatalogExercise $exercise): JsonResponse
    {
        return response()->json(
            $this->exercises->submit(
                $request->user(),
                $exercise->id,
                $request->validated('code'),
                $request->validated('results'),
            ),
        );
    }
}
