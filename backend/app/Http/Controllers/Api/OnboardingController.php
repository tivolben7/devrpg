<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Services\OnboardingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class OnboardingController extends Controller
{
    public function __construct(private readonly OnboardingService $onboarding)
    {
    }

    public function diagnostic(Request $request): JsonResponse
    {
        $data = $request->validate([
            'tech' => ['required', Rule::in(['html', 'css', 'javascript'])],
            'score' => ['required', 'integer', 'min:0', 'max:100'],
        ]);

        return response()->json($this->onboarding->diagnostic($request->user(), $data['tech'], $data['score']));
    }

    public function complete(Request $request): JsonResponse
    {
        $data = $request->validate(['goal' => ['required', 'string', 'max:40']]);

        return response()->json($this->onboarding->complete($request->user(), $data['goal']));
    }
}
