<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    protected $fillable = [
        'user_id',
        'lesson_id',
        'due_at',
        'interval_days',
        'ease',
        'reps',
        'last_result',
    ];

    protected $casts = [
        'due_at' => 'datetime',
        'ease' => 'float',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function lesson()
    {
        return $this->belongsTo(CatalogLesson::class, 'lesson_id');
    }
}
