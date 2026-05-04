<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Edit Program Diklat</title>
</head>
<body>
    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-program-edit-root"></div>

    <script>
        window.__MUI_PROGRAM_EDIT_DATA__ = {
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
                programUpdate: @json(route('program-diklat.update', $programDiklat)),
                trainer: @json(route('instruktur.index')),
                placement: @json(route('penempatan.index')),
            },
            form: {
                nama_diklat: @json(old('nama_diklat', $programDiklat->nama_diklat)),
                tanggal_mulai: @json(old('tanggal_mulai', $programDiklat->tanggal_mulai)),
                tanggal_selesai: @json(old('tanggal_selesai', $programDiklat->tanggal_selesai)),
            },
            errors: {
                nama_diklat: @json($errors->first('nama_diklat')),
                tanggal_mulai: @json($errors->first('tanggal_mulai')),
                tanggal_selesai: @json($errors->first('tanggal_selesai')),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/program-edit.js'])
</body>
</html>
