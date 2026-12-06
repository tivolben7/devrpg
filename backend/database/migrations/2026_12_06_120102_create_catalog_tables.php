<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Каталог учебного контента общий для всех пользователей.
        Schema::create('catalog_lessons', function (Blueprint $table) {
            $table->string('id', 80)->primary();
            $table->string('territory_id', 30)->index();
            $table->string('module_id', 60)->index();
            $table->string('title', 200);
            $table->unsignedSmallInteger('xp')->default(0);
            $table->json('skills')->nullable();
            $table->json('quiz')->nullable();
            $table->timestamps();
        });

        Schema::create('catalog_exercises', function (Blueprint $table) {
            $table->string('id', 80)->primary();
            $table->string('tech', 30)->index();
            $table->string('title', 200);
            $table->unsignedSmallInteger('xp')->default(0);
            $table->json('skills')->nullable();
            $table->unsignedTinyInteger('hints')->default(0);
            $table->json('tests')->nullable();
            $table->timestamps();
        });

        Schema::create('catalog_skills', function (Blueprint $table) {
            $table->string('id', 80)->primary();
            $table->string('tech', 30)->index();
            $table->string('name', 120);
            $table->json('depends_on')->nullable();
            $table->timestamps();
        });

        Schema::create('catalog_projects', function (Blueprint $table) {
            $table->string('id', 80)->primary();
            $table->string('title', 200);
            $table->unsignedSmallInteger('xp')->default(0);
            $table->json('stages')->nullable();
            $table->timestamps();
        });

        Schema::create('achievements', function (Blueprint $table) {
            $table->id();
            $table->string('key', 80)->unique();
            $table->string('title', 120);
            $table->string('description', 255);
            $table->string('icon', 40)->default('trophy');
            $table->unsignedSmallInteger('xp')->default(0);
            $table->string('rule', 60);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('achievements');
        Schema::dropIfExists('catalog_projects');
        Schema::dropIfExists('catalog_skills');
        Schema::dropIfExists('catalog_exercises');
        Schema::dropIfExists('catalog_lessons');
    }
};
