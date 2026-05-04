<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Detail Peserta</title>
</head>
<body>
    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-peserta-show-root"></div>

    <script>
        window.__MUI_PESERTA_SHOW_DATA__ = {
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
            },
            record: {
                id_peserta: @json($peserta->id_peserta),
                nama_peserta: @json($peserta->nama_peserta),
                email: @json($peserta->email),
                no_hp: @json($peserta->no_hp),
                alamat: @json($peserta->alamat),
                instansi: @json($peserta->instansi),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/peserta-show.js'])
</body>
</html>
