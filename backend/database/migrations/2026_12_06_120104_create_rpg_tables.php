<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('user_achievements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('achievement_id')->constrained()->cascadeOnDelete();
            $table->timestamp('unlocked_at');
            $table->timestamps();
            $table->unique(['user_id', 'achievement_id']);
        });

        Schema::create('project_progress', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('project_id', 80);
            $table->json('completed_stages')->nullable();
            $table->text('notes')->nullable();
            $table->timestamp('last_at');
            $table->timestamps();
            $table->unique(['user_id', 'project_id']);
            $table->foreign('project_id')->references('id')->on('catalog_projects')->cascadeOnDelete();
        });

        Schema::create('learning_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->timestamp('started_at');
            $table->timestamp('ended_at')->nullable();
            $table->unsignedInteger('xp_gained')->default(0);
            $table->index(['user_id', 'started_at']);
        });

        Schema::create('reviews', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('lesson_id', 80);
            $table->timestamp('due_at');
            $table->unsignedSmallInteger('interval_days')->default(1);
            $table->float('ease')->default(2.3);
            $table->unsignedSmallInteger('reps')->default(0);
            $table->string('last_result', 10)->nullable();
            $table->timestamps();
            $table->unique(['user_id', 'lesson_id']);
            $table->index(['user_id', 'due_at']);
            $table->foreign('lesson_id')->references('id')->on('catalog_lessons')->cascadeOnDelete();
        });

        Schema::create('user_notes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('lesson_id', 80);
            $table->text('text');
            $table->timestamps();
            $table->unique(['user_id', 'lesson_id']);
            $table->foreign('lesson_id')->references('id')->on('catalog_lessons')->cascadeOnDelete();
        });

        Schema::create('user_favorites', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('lesson_id', 80);
            $table->timestamps();
            $table->unique(['user_id', 'lesson_id']);
            $table->foreign('lesson_id')->references('id')->on('catalog_lessons')->cascadeOnDelete();
        });

        Schema::create('activity_entries', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('type', 30);
            $table->string('title', 200);
            $table->string('detail', 255)->nullable();
            $table->unsignedSmallInteger('xp')->default(0);
            $table->string('tech', 30)->nullable();
            $table->timestamp('occurred_at');
            $table->index(['user_id', 'occurred_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('activity_entries');
        Schema::dropIfExists('user_favorites');
        Schema::dropIfExists('user_notes');
        Schema::dropIfExists('reviews');
        Schema::dropIfExists('learning_sessions');
        Schema::dropIfExists('project_progress');
        Schema::dropIfExists('user_achievements');
    }
};
