<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatalogLesson extends Model
{
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = [
        'id',
        'territory_id',
        'module_id',
        'title',
        'xp',
        'skills',
        'quiz',
    ];

    protected $casts = [
        'skills' => 'array',
        'quiz' => 'array',
        'xp' => 'integer',
    ];

    public function completions()
    {
        return $this->hasMany(LessonCompletion::class, 'lesson_id');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'lesson_id');
    }
}
