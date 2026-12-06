<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('lesson_completions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('lesson_id', 80);
            $table->unsignedSmallInteger('xp_awarded')->default(0);
            $table->timestamp('completed_at');
            $table->timestamps();
            $table->unique(['user_id', 'lesson_id']);
            $table->foreign('lesson_id')->references('id')->on('catalog_lessons')->cascadeOnDelete();
        });

        Schema::create('quiz_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('lesson_id', 80);
            $table->unsignedSmallInteger('attempts')->default(0);
            $table->unsignedSmallInteger('best_correct')->default(0);
            $table->unsignedSmallInteger('total')->default(0);
            $table->unsignedSmallInteger('last_correct')->default(0);
            $table->timestamp('last_at');
            $table->timestamps();
            $table->unique(['user_id', 'lesson_id']);
            $table->foreign('lesson_id')->references('id')->on('catalog_lessons')->cascadeOnDelete();
        });

        Schema::create('exercise_attempts', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('exercise_id', 80);
            $table->unsignedSmallInteger('attempt_no')->default(1);
            $table->boolean('passed')->default(false);
            $table->unsignedTinyInteger('hints_used')->default(0);
            $table->json('code')->nullable();
            $table->json('failed_tests')->nullable();
            $table->unsignedSmallInteger('xp_awarded')->default(0);
            $table->timestamp('created_at');
            $table->index(['user_id', 'exercise_id']);
            $table->foreign('exercise_id')->references('id')->on('catalog_exercises')->cascadeOnDelete();
        });

        Schema::create('exercise_results', function (Blueprint $table) {
            $table->id();
            $table->foreignId('exercise_attempt_id')->constrained()->cascadeOnDelete();
            $table->string('test_id', 40);
            $table->boolean('passed')->default(false);
            $table->string('message', 255)->nullable();
            $table->timestamps();
            $table->unique(['exercise_attempt_id', 'test_id']);
        });

        Schema::create('hint_usages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('exercise_id', 80);
            $table->unsignedTinyInteger('hint_index');
            $table->timestamp('used_at');
            $table->unique(['user_id', 'exercise_id', 'hint_index']);
            $table->foreign('exercise_id')->references('id')->on('catalog_exercises')->cascadeOnDelete();
        });

        Schema::create('user_skills', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('skill_id', 80);
            $table->unsignedTinyInteger('level')->default(0);
            $table->string('source', 30)->default('lesson');
            $table->timestamp('updated_at');
            $table->unique(['user_id', 'skill_id']);
            $table->foreign('skill_id')->references('id')->on('catalog_skills')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_skills');
        Schema::dropIfExists('hint_usages');
        Schema::dropIfExists('exercise_results');
        Schema::dropIfExists('exercise_attempts');
        Schema::dropIfExists('quiz_results');
        Schema::dropIfExists('lesson_completions');
    }
};
