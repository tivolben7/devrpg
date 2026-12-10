<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ImportProgressRequest;
use App\Services\LegacyImportService;
use App\Services\ProgressService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProgressController extends Controller
{
    public function __construct(
        private readonly ProgressService $progress,
        private readonly LegacyImportService $legacy,
    ) {
    }

    public function show(Request $request): JsonResponse
    {
        return response()->json($this->progress->snapshot($request->user()));
    }

    /**
     * Переносит существующий localStorage-прогресс на сервер.
     * Повторный вызов безопасен и ничего не начисляет дважды.
     */
    public function import(ImportProgressRequest $request): JsonResponse
    {
        $result = $this->legacy->import($request->user(), $request->validated('payload'));

        return response()->json([
            'result' => $result,
            'progress' => $this->progress->snapshot($request->user()->fresh()),
        ]);
    }

    /** Полный сброс прогресса: и на сервере, иначе он вернётся после перезагрузки. */
    public function reset(Request $request): JsonResponse
    {
        return response()->json($this->progress->reset($request->user()));
    }
}
