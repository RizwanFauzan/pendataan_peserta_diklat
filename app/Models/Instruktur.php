<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Instruktur extends Model
{
    protected $table = 'instrukturs';
    protected $primaryKey = 'id_instruktur';

    protected $fillable = [
        'id_user',
        'nama_instruktur',
        'email',
        'no_hp',
        'alamat',
    ];

    public function getRouteKeyName(): string
    {
        return 'id_instruktur';
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'id_user');
    }
}
