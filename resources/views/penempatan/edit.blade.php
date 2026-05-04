<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Edit Penempatan Peserta</title>
</head>
<body>
    @php
        $pesertaOptions = [['value' => '', 'label' => '-- Pilih Peserta --']];
        foreach ($pesertas as $peserta) {
            $pesertaOptions[] = [
                'value' => (string) $peserta->id_peserta,
                'label' => $peserta->nama_peserta,
            ];
        }

        $programOptions = [['value' => '', 'label' => '-- Pilih Program Diklat --']];
        foreach ($programDiklats as $program) {
            $programOptions[] = [
                'value' => (string) $program->id_diklat,
                'label' => $program->nama_diklat,
            ];
        }

        $instrukturOptions = [['value' => '', 'label' => '-- Pilih Instruktur --']];
        foreach ($instrukturs as $instruktur) {
            $instrukturOptions[] = [
                'value' => (string) $instruktur->id_instruktur,
                'label' => $instruktur->nama_instruktur,
            ];
        }
    @endphp

    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-penempatan-edit-root"></div>

    <script>
        window.__MUI_PENEMPATAN_EDIT_DATA__ = {
            user: {
                username: @json(auth()->user()->username),
                role: @json(auth()->user()->role),
            },
            links: {
                dashboard: @json(route('dashboard')),
                peserta: @json(route('peserta.index')),
                logout: @json(route('logout')),
                users: @json(route('users.index')),
                programDiklat: @json(route('program-diklat.index')),
                trainer: @json(route('instruktur.index')),
                placement: @json(route('penempatan.index')),
                placementUpdate: @json(route('penempatan.update', $penempatan)),
            },
            options: {
                pesertas: @json($pesertaOptions),
                programDiklats: @json($programOptions),
                instrukturs: @json($instrukturOptions),
            },
            form: {
                id_peserta: @json(old('id_peserta', (string) $penempatan->id_peserta)),
                id_diklat: @json(old('id_diklat', (string) $penempatan->id_diklat)),
                id_instruktur: @json(old('id_instruktur', (string) $penempatan->id_instruktur)),
            },
            errors: {
                id_peserta: @json($errors->first('id_peserta')),
                id_diklat: @json($errors->first('id_diklat')),
                id_instruktur: @json($errors->first('id_instruktur')),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/penempatan-edit.js'])
</body>
</html>
