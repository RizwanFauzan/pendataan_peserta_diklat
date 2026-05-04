<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Edit Peserta</title>
</head>
<body>
    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-peserta-edit-root"></div>

    <script>
        window.__MUI_PESERTA_EDIT_DATA__ = {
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
                pesertaUpdate: @json(route('peserta.update', $peserta)),
                trainer: @json(route('instruktur.index')),
                placement: @json(route('penempatan.index')),
            },
            form: {
                nama_peserta: @json(old('nama_peserta', $peserta->nama_peserta)),
                email: @json(old('email', $peserta->email)),
                no_hp: @json(old('no_hp', $peserta->no_hp)),
                alamat: @json(old('alamat', $peserta->alamat)),
                instansi: @json(old('instansi', $peserta->instansi)),
            },
            errors: {
                nama_peserta: @json($errors->first('nama_peserta')),
                email: @json($errors->first('email')),
                no_hp: @json($errors->first('no_hp')),
                alamat: @json($errors->first('alamat')),
                instansi: @json($errors->first('instansi')),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/peserta-edit.js'])
</body>
</html>