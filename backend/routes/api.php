<?php

use App\Http\Controllers\Api\AchievementController;
use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CatalogController;
use App\Http\Controllers\Api\ExerciseController;
use App\Http\Controllers\Api\InvitationController;
use App\Http\Controllers\Api\LearningController;
use App\Http\Controllers\Api\OnboardingController;
use App\Http\Controllers\Api\ProfileController;
use App\Http\Controllers\Api\ProgressController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\SyncController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('/register', [AuthController::class, 'register'])->middleware('throttle:6,1');
    Route::post('/login', [AuthController::class, 'login'])->middleware('throttle:10,1');
    Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])->middleware('throttle:3,1');
    Route::post('/reset-password', [AuthController::class, 'resetPassword'])->middleware('throttle:3,1');
});

Route::get('/catalog/version', [CatalogController::class, 'version']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/auth/logout', [AuthController::class, 'logout']);
    Route::get('/auth/me', [AuthController::class, 'me']);

    Route::get('/progress', [ProgressController::class, 'show']);
    Route::delete('/progress', [ProgressController::class, 'reset']);
    Route::post('/progress/import', [ProgressController::class, 'import']);

    Route::post('/sync/push', [SyncController::class, 'push']);
    Route::get('/sync/pull', [SyncController::class, 'pull']);

    Route::patch('/profile', [ProfileController::class, 'update']);
    Route::patch('/settings', [ProfileController::class, 'settings']);

    Route::post('/lessons/{lesson}/complete', [LearningController::class, 'complete']);
    Route::post('/lessons/{lesson}/quiz', [LearningController::class, 'quiz']);
    Route::post('/exercises/{exercise}/hint', [ExerciseController::class, 'hint']);
    Route::post('/exercises/{exercise}/submit', [ExerciseController::class, 'submit']);
    Route::post('/reviews/{lesson}/answer', [ReviewController::class, 'answer']);
    Route::post('/projects/{project}/stages/{stage}/complete', [ProjectController::class, 'completeStage']);
    Route::put('/projects/{project}/notes', [ProjectController::class, 'notes']);
    Route::post('/onboarding/diagnostic', [OnboardingController::class, 'diagnostic']);
    Route::post('/onboarding/complete', [OnboardingController::class, 'complete']);
    Route::get('/achievements', [AchievementController::class, 'index']);

    Route::middleware('can:access-admin')->group(function () {
        Route::get('/admin/overview', [AdminController::class, 'overview']);
        Route::get('/admin/users', [AdminController::class, 'users']);
        Route::get('/admin/users/{user}', [AdminController::class, 'user']);
        Route::patch('/admin/users/{user}/role', [AdminController::class, 'updateRole']);
        Route::post('/admin/users/{user}/reset-password', [AdminController::class, 'resetPassword']);

        Route::get('/invitations', [InvitationController::class, 'index']);
        Route::post('/invitations', [InvitationController::class, 'store']);
        Route::delete('/invitations/{invitation}', [InvitationController::class, 'destroy']);
    });
});
