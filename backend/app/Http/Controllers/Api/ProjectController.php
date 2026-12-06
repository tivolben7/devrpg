<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SaveProjectNotesRequest;
use App\Models\CatalogProject;
use App\Services\ProjectService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProjectController extends Controller
{
    public function __construct(private readonly ProjectService $projects)
    {
    }

    public function completeStage(Request $request, CatalogProject $project, string $stage): JsonResponse
    {
        return response()->json($this->projects->completeStage($request->user(), $project->id, $stage));
    }

    public function notes(SaveProjectNotesRequest $request, CatalogProject $project): JsonResponse
    {
        $progress = \App\Models\ProjectProgress::firstOrCreate(
            ['user_id' => $request->user()->id, 'project_id' => $project->id],
            ['completed_stages' => [], 'last_at' => now()],
        );
        $progress->notes = $request->validated('notes');
        $progress->last_at = now();
        $progress->save();

        return response()->json(['projectId' => $project->id, 'saved' => true]);
    }
}
