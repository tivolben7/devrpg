<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserSkill extends Model
{
    public $timestamps = false;
    protected $fillable = [
        'user_id',
        'skill_id',
        'level',
        'source',
        'updated_at',
    ];

    protected $casts = [
        'updated_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function skill()
    {
        return $this->belongsTo(CatalogSkill::class, 'skill_id');
    }
}
