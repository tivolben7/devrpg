<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProjectProgress extends Model
{
    protected $fillable = [
        'user_id',
        'project_id',
        'completed_stages',
        'notes',
        'last_at',
    ];

    protected $casts = [
        'completed_stages' => 'array',
        'last_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function project()
    {
        return $this->belongsTo(CatalogProject::class, 'project_id');
    }
}
