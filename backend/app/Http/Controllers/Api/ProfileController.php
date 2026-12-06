<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\UpdateProfileRequest;
use App\Http\Requests\UpdateSettingsRequest;
use App\Services\ProfileService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ProfileController extends Controller
{
    public function __construct(private readonly ProfileService $profiles)
    {
    }

    public function update(UpdateProfileRequest $request): JsonResponse
    {
        $profile = $this->profiles->updateProfile($request->user(), $request->validated());

        return response()->json(['profile' => $profile]);
    }

    public function settings(UpdateSettingsRequest $request): JsonResponse
    {
        $settings = $this->profiles->updateSettings($request->user(), $request->validated());

        return response()->json(['settings' => $settings]);
    }

    public function show(Request $request): JsonResponse
    {
        $user = $request->user();

        return response()->json([
            'user' => ['id' => $user->id, 'name' => $user->name, 'email' => $user->email, 'role' => $user->role],
            'profile' => $user->profile,
            'settings' => $user->settings,
        ]);
    }
}
