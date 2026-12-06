<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->string('role', 20)->default('member')->after('password');
            $table->timestamp('last_seen_at')->nullable()->after('role');
        });

        Schema::create('profiles', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('display_name', 80)->nullable();
            $table->string('avatar_color', 7)->default('#38bdf8');
            $table->text('bio')->nullable();
            $table->string('goal', 40)->nullable();
            $table->timestamps();
        });

        Schema::create('user_settings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->string('theme', 10)->default('dark');
            $table->boolean('sidebar_collapsed')->default(false);
            $table->string('lesson_font_size', 10)->default('normal');
            $table->string('motion', 10)->default('full');
            $table->timestamps();
        });

        Schema::create('learning_progress', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->unsignedInteger('streak_count')->default(0);
            $table->unsignedInteger('streak_best')->default(0);
            $table->date('streak_last_day')->nullable();
            $table->boolean('onboarding_completed')->default(false);
            $table->string('onboarding_goal', 40)->nullable();
            $table->json('diagnostics')->nullable();
            $table->json('lesson_positions')->nullable();
            $table->timestamp('legacy_imported_at')->nullable();
            $table->timestamps();
        });

        Schema::create('user_experiences', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->unique()->constrained()->cascadeOnDelete();
            $table->unsignedInteger('xp')->default(0);
            $table->unsignedInteger('level')->default(1);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('user_experiences');
        Schema::dropIfExists('learning_progress');
        Schema::dropIfExists('user_settings');
        Schema::dropIfExists('profiles');
        Schema::table('users', function (Blueprint $table) {
            $table->dropColumn(['role', 'last_seen_at']);
        });
    }
};
