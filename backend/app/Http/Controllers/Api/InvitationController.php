<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\InvitationRequest;
use App\Models\Invitation;
use App\Services\InvitationService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class InvitationController extends Controller
{
    public function __construct(private readonly InvitationService $invitations)
    {
    }

    public function index(): JsonResponse
    {
        return response()->json([
            'invitations' => Invitation::withCount([])->orderByDesc('id')->get()->map(fn (Invitation $invitation) => [
                'id' => $invitation->id,
                'code' => $invitation->code,
                'email' => $invitation->email,
                'used_at' => $invitation->used_at?->toIso8601String(),
                'expires_at' => $invitation->expires_at?->toIso8601String(),
                'created_at' => $invitation->created_at?->toIso8601String(),
            ]),
        ]);
    }

    public function store(InvitationRequest $request): JsonResponse
    {
        $invitation = $this->invitations->create(
            $request->user(),
            $request->validated('email'),
            $request->validated('days', 14),
        );

        return response()->json(['invitation' => $invitation], 201);
    }

    public function destroy(Request $request, Invitation $invitation): JsonResponse
    {
        if ($invitation->used_at) {
            return response()->json(['message' => 'Использованное приглашение нельзя удалить.'], 422);
        }
        $invitation->delete();

        return response()->json(['message' => 'Приглашение удалено.']);
    }
}
