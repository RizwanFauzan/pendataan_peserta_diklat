<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PenempatanPeserta extends Model
{
    protected $table = 'penempatan_pesertas';
    protected $primaryKey = 'id_penempatan';

    protected $fillable = [
        'id_peserta',
        'id_diklat',
        'id_instruktur',
    ];

    public function getRouteKeyName(): string
    {
        return 'id_penempatan';
    }

    public function peserta(): BelongsTo
    {
        return $this->belongsTo(Peserta::class, 'id_peserta', 'id_peserta');
    }

    public function programDiklat(): BelongsTo
    {
        return $this->belongsTo(ProgramDiklat::class, 'id_diklat', 'id_diklat');
    }

    public function instruktur(): BelongsTo
    {
        return $this->belongsTo(Instruktur::class, 'id_instruktur', 'id_instruktur');
    }
}
