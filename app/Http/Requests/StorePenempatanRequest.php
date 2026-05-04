<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StorePenempatanRequest extends FormRequest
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
        return [
            'id_peserta' => [
                'required',
                'exists:pesertas,id_peserta',
                'unique:penempatan_pesertas,id_peserta',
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
