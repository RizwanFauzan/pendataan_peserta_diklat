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
        Schema::create('penempatan_pesertas', function (Blueprint $table) {
            $table->id('id_penempatan');
            $table->foreignId('id_peserta')->constrained('pesertas', 'id_peserta')->onDelete('cascade');
            $table->foreignId('id_diklat')->constrained('program_diklats', 'id_diklat')->onDelete('cascade');
            $table->foreignId('id_instruktur')->constrained('instrukturs', 'id_instruktur')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('penempatan_pesertas');
    }
};
