<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CatalogExercise;
use App\Models\CatalogLesson;
use App\Models\CatalogSkill;
use Illuminate\Http\JsonResponse;

class CatalogController extends Controller
{
    public function version(): JsonResponse
    {
        $lessons = CatalogLesson::orderBy('id')->pluck('xp', 'id')->all();
        $exercises = CatalogExercise::orderBy('id')->pluck('xp', 'id')->all();
        $skills = CatalogSkill::orderBy('id')->pluck('id')->all();

        return response()->json([
            'checksum' => md5(json_encode([$lessons, $exercises, $skills])),
            'lessons' => count($lessons),
            'exercises' => count($exercises),
            'skills' => count($skills),
        ]);
    }
}
