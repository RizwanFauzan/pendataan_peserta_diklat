<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Edit Instruktur</title>
</head>
<body>
    @php
        $userOptions = [['value' => '', 'label' => '-- Pilih User Instruktur --']];
        foreach ($users as $user) {
            $userOptions[] = [
                'value' => (string) $user->id,
                'label' => $user->username . ' (' . $user->email . ')',
            ];
        }
    @endphp

    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-instruktur-edit-root"></div>

    <script>
        window.__MUI_INSTRUKTUR_EDIT_DATA__ = {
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
                trainerUpdate: @json(route('instruktur.update', $instruktur)),
                placement: @json(route('penempatan.index')),
            },
            options: {
                users: @json($userOptions),
            },
            form: {
                id_user: @json(old('id_user', (string) $instruktur->id_user)),
                nama_instruktur: @json(old('nama_instruktur', $instruktur->nama_instruktur)),
                email: @json(old('email', $instruktur->email)),
                no_hp: @json(old('no_hp', $instruktur->no_hp)),
                alamat: @json(old('alamat', $instruktur->alamat)),
            },
            errors: {
                id_user: @json($errors->first('id_user')),
                nama_instruktur: @json($errors->first('nama_instruktur')),
                email: @json($errors->first('email')),
                no_hp: @json($errors->first('no_hp')),
                alamat: @json($errors->first('alamat')),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/instruktur-edit.js'])
</body>
</html>
