<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('penempatan_pesertas', function (Blueprint $table) {
            $table->unique('id_peserta', 'penempatan_peserta_unique');
            $table->dropUnique('penempatan_peserta_diklat_unique');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('penempatan_pesertas', function (Blueprint $table) {
            $table->unique(['id_peserta', 'id_diklat'], 'penempatan_peserta_diklat_unique');
            $table->dropUnique('penempatan_peserta_unique');
        });
    }
};
