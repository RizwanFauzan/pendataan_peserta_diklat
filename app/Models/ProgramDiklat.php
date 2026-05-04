<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ProgramDiklat extends Model
{
    protected $table = 'program_diklats';
    protected $primaryKey = 'id_diklat';

    protected $fillable = [
        'nama_diklat',
        'tanggal_mulai',
        'tanggal_selesai',
    ];

    public function getRouteKeyName(): string
    {
        return 'id_diklat';
    }
}
