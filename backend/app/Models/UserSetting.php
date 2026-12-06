<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserSetting extends Model
{
    protected $fillable = [
        'user_id',
        'theme',
        'sidebar_collapsed',
        'lesson_font_size',
        'motion',
    ];

    protected $casts = [
        'sidebar_collapsed' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
