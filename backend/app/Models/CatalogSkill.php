<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatalogSkill extends Model
{
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = [
        'id',
        'tech',
        'name',
        'depends_on',
    ];

    protected $casts = [
        'depends_on' => 'array',
    ];

    public function userSkills()
    {
        return $this->hasMany(UserSkill::class, 'skill_id');
    }
}
