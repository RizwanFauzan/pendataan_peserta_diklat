<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Detail Instruktur</title>
</head>
<body>
    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-instruktur-show-root"></div>

    <script>
        window.__MUI_INSTRUKTUR_SHOW_DATA__ = {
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
                id_instruktur: @json($instruktur->id_instruktur),
                user_username: @json(optional($instruktur->user)->username),
                user_email: @json(optional($instruktur->user)->email),
                nama_instruktur: @json($instruktur->nama_instruktur),
                email: @json($instruktur->email),
                no_hp: @json($instruktur->no_hp),
                alamat: @json($instruktur->alamat),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/instruktur-show.js'])
</body>
</html>
