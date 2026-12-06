<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuizResult extends Model
{
    protected $fillable = [
        'user_id',
        'lesson_id',
        'attempts',
        'best_correct',
        'total',
        'last_correct',
        'last_at',
    ];

    protected $casts = [
        'last_at' => 'datetime',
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
