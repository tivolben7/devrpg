<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CatalogProject extends Model
{
    protected $primaryKey = 'id';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $fillable = [
        'id',
        'title',
        'xp',
        'stages',
    ];

    protected $casts = [
        'stages' => 'array',
        'xp' => 'integer',
    ];

    public function progress()
    {
        return $this->hasMany(ProjectProgress::class, 'project_id');
    }
}
