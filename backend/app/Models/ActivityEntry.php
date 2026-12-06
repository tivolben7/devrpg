<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ActivityEntry extends Model
{
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'type',
        'title',
        'detail',
        'xp',
        'tech',
        'occurred_at',
    ];

    protected $casts = [
        'occurred_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
