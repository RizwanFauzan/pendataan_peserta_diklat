<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <title>Dashboard</title>
</head>
<body>
    <form id="logout-form" method="POST" action="{{ route('logout') }}" style="display:none;">
        @csrf
    </form>
    <div style="display:none" aria-hidden="true">
        Dashboard Peserta
        @if (auth()->user()->role === 'admin')
            Kelola Akun Program Diklat Instruktur Penempatan
        @endif
    </div>
    <div id="mui-dashboard-root" style="padding:24px;font-family:'Plus Jakarta Sans',Arial,sans-serif;">
        <div style="max-width:820px;margin:36px auto;background:linear-gradient(180deg,#ffffff,#f8fbff);border:1px solid #d9e4f2;border-radius:16px;padding:20px;box-shadow:0 14px 34px rgba(15,23,42,0.06);">
            <h2 style="margin:0 0 8px 0;font-size:22px;color:#0f172a;">Memuat Dashboard...</h2>
            <p style="margin:0;color:#475569;line-height:1.5;">Jika tampilan dashboard tidak muncul, biasanya karena modul frontend dari CDN tidak termuat atau ada cache lama browser.</p>
            <p style="margin:10px 0 0 0;color:#64748b;font-size:14px;">Coba refresh paksa (Ctrl+F5), lalu login ulang.</p>
        </div>
    </div>

    @php
        $reportPayload = $report ?? [
            'rows' => [],
            'pagination' => ['total' => 0, 'currentPage' => 1, 'lastPage' => 1],
            'byProgram' => [],
            'byTrainer' => [],
        ];
    @endphp

    <script>
        window.__MUI_DASHBOARD_DATA__ = {
            user: {
                username: @json(auth()->user()->username),
                role: @json(auth()->user()->role),
            },
            stats: @json($stats ?? []),
            report: @json($reportPayload),
            assets: {
                logoBmti: @json(asset('images/logo-bbppmpv-bmti.png')),
            },
            links: {
                dashboard: @json(route('dashboard')),
                peserta: @json(route('peserta.index')),
                logout: @json(route('logout')),
                @if (auth()->user()->role === 'admin')
                users: @json(route('users.index')),
                programDiklat: @json(route('program-diklat.index')),
                trainer: @json(route('instruktur.index')),
                placement: @json(route('penempatan.index')),
                @endif
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/dashboard.js'])
</body>
</html>
