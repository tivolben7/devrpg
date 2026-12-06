<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserExperience extends Model
{
    protected $fillable = [
        'user_id',
        'xp',
        'level',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
