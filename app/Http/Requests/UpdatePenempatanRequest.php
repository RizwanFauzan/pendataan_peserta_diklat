<?php

namespace App\Http\Requests;

use App\Models\PenempatanPeserta;
use Illuminate\Foundation\Http\FormRequest;

class UpdatePenempatanRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        /** @var PenempatanPeserta $penempatan */
        $penempatan = $this->route('penempatan');

        return [
            'id_peserta' => [
                'required',
                'exists:pesertas,id_peserta',
                'unique:penempatan_pesertas,id_peserta,'.$penempatan->id_penempatan.',id_penempatan',
            ],
            'id_diklat' => 'required|exists:program_diklats,id_diklat',
            'id_instruktur' => 'required|exists:instrukturs,id_instruktur',
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'id_peserta.unique' => 'Peserta sudah pernah ditempatkan dan tidak bisa dipilih lagi.',
        ];
    }
}
