<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class HintUsage extends Model
{
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'exercise_id',
        'hint_index',
        'used_at',
    ];

    protected $casts = [
        'used_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function exercise()
    {
        return $this->belongsTo(CatalogExercise::class, 'exercise_id');
    }
}
