<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SyncPushRequest;
use App\Services\ProgressService;
use App\Services\SyncService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SyncController extends Controller
{
    public function __construct(
        private readonly SyncService $sync,
        private readonly ProgressService $progress,
    ) {
    }

    public function push(SyncPushRequest $request): JsonResponse
    {
        return response()->json(
            $this->sync->apply($request->user(), $request->validated('operations')),
        );
    }

    public function pull(Request $request): JsonResponse
    {
        return response()->json($this->progress->snapshot($request->user()));
    }
}
