<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Data Peserta</title>
</head>
<body>
    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">@csrf</form>
    <div id="mui-peserta-root" style="padding:24px;font-family:'Plus Jakarta Sans',Arial,sans-serif;">
        <div style="max-width:820px;margin:36px auto;background:linear-gradient(180deg,#ffffff,#f8fbff);border:1px solid #d9e4f2;border-radius:16px;padding:20px;box-shadow:0 14px 34px rgba(15,23,42,0.06);">
            <h2 style="margin:0 0 8px 0;font-size:22px;color:#0f172a;">Memuat Halaman Peserta...</h2>
            <p style="margin:0;color:#475569;line-height:1.5;">Jika halaman tidak muncul, modul frontend belum termuat sempurna.</p>
            <p style="margin:10px 0 0 0;color:#64748b;font-size:14px;">Silakan refresh paksa (Ctrl+F5).</p>
        </div>
    </div>

    <script>
        window.__MUI_PESERTA_DATA__ = {
            user: {
                id: @json(auth()->id()),
                username: @json(auth()->user()->username),
                role: @json(auth()->user()->role),
            },
            links: {
                dashboard: @json(route('dashboard')),
                peserta: @json(route('peserta.index')),
                logout: @json(route('logout')),
                pesertaCreate: @json(route('peserta.create')),
                @if (auth()->user()->role === 'admin')
                users: @json(route('users.index')),
                programDiklat: @json(route('program-diklat.index')),
                trainer: @json(route('instruktur.index')),
                placement: @json(route('penempatan.index')),
                @endif
            },
            rows: @json($pesertas->items()),
            pagination: {
                currentPage: @json($pesertas->currentPage()),
                lastPage: @json($pesertas->lastPage()),
                prevUrl: @json($pesertas->previousPageUrl()),
                nextUrl: @json($pesertas->nextPageUrl()),
                total: @json($pesertas->total()),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/peserta-index.js'])
</body>
</html>
