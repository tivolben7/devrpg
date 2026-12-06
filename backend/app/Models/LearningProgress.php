<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class LearningProgress extends Model
{
    protected $fillable = [
        'user_id',
        'streak_count',
        'streak_best',
        'streak_last_day',
        'onboarding_completed',
        'onboarding_goal',
        'diagnostics',
        'lesson_positions',
    ];

    protected $casts = [
        'streak_last_day' => 'date',
        'onboarding_completed' => 'boolean',
        'diagnostics' => 'array',
        'lesson_positions' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
