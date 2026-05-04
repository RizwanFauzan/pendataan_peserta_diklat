<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Peserta extends Model
{
    protected $table = 'pesertas';
    protected $primaryKey = 'id_peserta';

    protected $fillable = [
        'nama_peserta',
        'email',
        'no_hp',
        'alamat',
        'instansi',
    ];

    public function getRouteKeyName(): string
    {
        return 'id_peserta';
    }
}
