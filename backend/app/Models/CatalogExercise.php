<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatalogExercise extends Model
{
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = [
        'id',
        'tech',
        'title',
        'xp',
        'skills',
        'hints',
        'tests',
    ];

    protected $casts = [
        'skills' => 'array',
        'tests' => 'array',
        'xp' => 'integer',
        'hints' => 'integer',
    ];

    public function attempts()
    {
        return $this->hasMany(ExerciseAttempt::class, 'exercise_id');
    }
}
