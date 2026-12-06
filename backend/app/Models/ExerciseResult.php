<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExerciseResult extends Model
{
    protected $fillable = [
        'exercise_attempt_id',
        'test_id',
        'passed',
        'message',
    ];

    protected $casts = [
        'passed' => 'boolean',
    ];

    public function attempt()
    {
        return $this->belongsTo(ExerciseAttempt::class, 'exercise_attempt_id');
    }
}
