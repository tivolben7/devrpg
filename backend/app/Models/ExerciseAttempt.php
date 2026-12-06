<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ExerciseAttempt extends Model
{
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'exercise_id',
        'attempt_no',
        'passed',
        'hints_used',
        'code',
        'failed_tests',
        'xp_awarded',
        'created_at',
    ];

    protected $casts = [
        'passed' => 'boolean',
        'code' => 'array',
        'failed_tests' => 'array',
        'created_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function exercise()
    {
        return $this->belongsTo(CatalogExercise::class, 'exercise_id');
    }

    public function results()
    {
        return $this->hasMany(ExerciseResult::class);
    }
}
