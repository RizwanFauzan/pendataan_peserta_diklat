<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Pendataan Peserta Diklat')</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Material+Symbols+Outlined" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/8.2.0/mdb.min.css" rel="stylesheet">
    <style>
        :root {
            --bg: #eef2f6;
            --surface: #ffffff;
            --text: #1f2937;
            --muted: #64748b;
            --primary: #1565c0;
            --primary-dark: #0f4c92;
            --danger: #d32f2f;
            --border: #dbe4f0;
            --shadow: 0 12px 30px rgba(15, 23, 42, 0.08);
            --radius: 16px;

            --mdb-primary: #1565c0;
            --mdb-link-color: #0f4c92;
        }

        * {
            box-sizing: border-box;
        }

        body {
            margin: 0;
            font-family: "Plus Jakarta Sans", "Segoe UI", sans-serif;
            background:
                radial-gradient(circle at 8% 2%, rgba(30, 136, 229, 0.12), transparent 42%),
                radial-gradient(circle at 92% 96%, rgba(15, 76, 146, 0.08), transparent 35%),
                var(--bg);
            color: var(--text);
        }

        .app-navbar {
            background: linear-gradient(120deg, #0f4c92, #1565c0 48%, #1e88e5);
            box-shadow: var(--shadow);
        }

        .app-navbar .navbar-brand {
            font-size: 18px;
            font-weight: 700;
            letter-spacing: 0.2px;
        }

        .brand-wrap {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            color: #fff;
            text-decoration: none;
            min-width: 0;
        }

        .brand-logo {
            width: 42px;
            height: 42px;
            object-fit: contain;
            border-radius: 10px;
            background: rgba(255, 255, 255, 0.16);
            border: 1px solid rgba(255, 255, 255, 0.28);
            padding: 4px;
            flex: 0 0 auto;
        }

        .brand-text {
            display: flex;
            flex-direction: column;
            line-height: 1.1;
            min-width: 0;
        }

        .brand-title {
            font-size: 16px;
            font-weight: 700;
            color: #fff;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 330px;
        }

        .brand-subtitle {
            font-size: 11px;
            font-weight: 500;
            color: rgba(255, 255, 255, 0.86);
            letter-spacing: 0.2px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            max-width: 330px;
        }

        .app-navbar .nav-link {
            color: #e5edff;
            border-radius: 8px;
            padding: 8px 12px;
        }

        .app-navbar .nav-link:hover,
        .app-navbar .nav-link:focus {
            background: rgba(255, 255, 255, 0.15);
            color: #fff;
        }

        .btn-primary {
            --mdb-btn-bg: #1565c0;
            --mdb-btn-border-color: #1565c0;
            --mdb-btn-hover-bg: #0f4c92;
            --mdb-btn-hover-border-color: #0f4c92;
            --mdb-btn-active-bg: #0d3f78;
            --mdb-btn-active-border-color: #0d3f78;
        }

        .btn-outline-primary {
            --mdb-btn-color: #1565c0;
            --mdb-btn-border-color: #1565c0;
            --mdb-btn-hover-bg: #1565c0;
            --mdb-btn-hover-border-color: #1565c0;
            --mdb-btn-active-bg: #0f4c92;
            --mdb-btn-active-border-color: #0f4c92;
        }

        .form-control:focus,
        .form-select:focus {
            border-color: #93c5fd;
            box-shadow: 0 0 0 0.25rem rgba(21, 101, 192, 0.2);
        }

        .app-shell {
            max-width: 1100px;
        }

        .app-card {
            background: var(--surface);
            border: 1px solid var(--border);
            border-radius: var(--radius);
            box-shadow: var(--shadow);
            padding: 22px;
            position: relative;
            overflow: hidden;
        }

        .app-card::before {
            content: "";
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            height: 4px;
            background: linear-gradient(90deg, #1e88e5, #1565c0);
        }

        .card,
        .modal-content,
        .toast {
            border-radius: 14px;
        }

        .card,
        .modal-content {
            border-color: var(--border);
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.07);
        }

        .card .card-body {
            padding: 1rem 1.1rem;
        }

        .btn {
            border-radius: 10px;
            letter-spacing: 0.2px;
            text-transform: none;
            font-weight: 500;
        }

        .btn-icon {
            display: inline-flex;
            align-items: center;
            gap: 6px;
        }

        .btn-icon .material-symbols-outlined {
            font-size: 1.05rem;
            line-height: 1;
        }

        .page-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 14px;
        }

        .page-title {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            font-weight: 700;
            color: #123e72;
        }

        .page-title .material-symbols-outlined {
            font-size: 1.25rem;
        }

        .form-label {
            font-size: 0.82rem;
            font-weight: 600;
            color: #475569;
            letter-spacing: 0.2px;
            margin-bottom: 0.35rem;
        }

        .form-control,
        .form-select {
            border-radius: 10px;
            border-color: #cfd9e6;
            background-color: #fbfdff;
            min-height: 42px;
        }

        .form-control::placeholder {
            color: #94a3b8;
        }

        .table {
            --mdb-table-bg: #fff;
            border-radius: 12px;
            overflow: hidden;
            border: 1px solid #e2e8f0;
        }

        .table thead th {
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 0.35px;
            color: #475569;
            background: #f3f7fd;
            border-bottom-width: 1px;
        }

        .table > :not(caption) > * > * {
            padding: 0.72rem 0.8rem;
            vertical-align: middle;
        }

        .table-hover tbody tr:hover {
            background: #f8fbff;
        }

        .alert {
            border-radius: 12px;
            border: 1px solid transparent;
        }

        .pagination {
            --bs-pagination-padding-x: 0.78rem;
            --bs-pagination-padding-y: 0.44rem;
            --bs-pagination-font-size: 0.92rem;
            --bs-pagination-border-radius: 10px;
            --bs-pagination-color: #0f4c92;
            --bs-pagination-bg: #ffffff;
            --bs-pagination-border-color: #d7e2f0;
            --bs-pagination-hover-color: #0a3768;
            --bs-pagination-hover-bg: #ecf4ff;
            --bs-pagination-hover-border-color: #c4d9f2;
            --bs-pagination-focus-color: #0a3768;
            --bs-pagination-focus-bg: #ecf4ff;
            --bs-pagination-focus-box-shadow: 0 0 0 0.2rem rgba(21, 101, 192, 0.15);
            --bs-pagination-active-color: #fff;
            --bs-pagination-active-bg: #1565c0;
            --bs-pagination-active-border-color: #1565c0;
            --bs-pagination-disabled-color: #94a3b8;
            --bs-pagination-disabled-bg: #f8fafc;
            --bs-pagination-disabled-border-color: #e2e8f0;
            gap: 6px;
            flex-wrap: wrap;
        }

        .page-link {
            border-radius: 10px !important;
            font-weight: 500;
            min-width: 40px;
            text-align: center;
        }

        .page-item.active .page-link {
            box-shadow: 0 6px 16px rgba(21, 101, 192, 0.25);
        }

        .table-empty {
            text-align: center;
            color: #64748b;
            font-style: italic;
            padding: 1rem !important;
        }

        .badge-role {
            font-weight: 600;
            letter-spacing: 0.2px;
            border-radius: 999px;
            padding: 0.45rem 0.75rem;
        }

        .badge-role-admin {
            background: #e8f1fd;
            color: #0f4c92;
            border: 1px solid #c9def7;
        }

        .badge-role-instruktur {
            background: #eaf8ef;
            color: #196a3d;
            border: 1px solid #cdeed8;
        }

        .badge-status {
            display: inline-flex;
            align-items: center;
            gap: 4px;
            border-radius: 999px;
            padding: 0.35rem 0.65rem;
            font-size: 0.74rem;
            font-weight: 600;
            letter-spacing: 0.2px;
            border: 1px solid transparent;
        }

        .badge-status-success {
            background: #e9f9ee;
            color: #17653b;
            border-color: #c6ebd4;
        }

        .badge-status-warning {
            background: #fff7e7;
            color: #8a5a00;
            border-color: #f6dfab;
        }

        .badge-status-info {
            background: #eaf4ff;
            color: #0f4c92;
            border-color: #c9def7;
        }

        .filter-card {
            border: 1px solid #dbe7f3;
            border-radius: 14px;
            background: #f9fcff;
            padding: 14px;
            margin-bottom: 14px;
        }

        .metric-card {
            border: 1px solid #d9e6f3;
            border-radius: 14px;
            background: #fff;
            box-shadow: 0 8px 18px rgba(15, 23, 42, 0.06);
            height: 100%;
        }

        .metric-label {
            text-transform: uppercase;
            letter-spacing: 0.35px;
            font-size: 0.7rem;
            color: #64748b;
            margin-bottom: 0.28rem;
        }

        .metric-value {
            font-size: 1.9rem;
            font-weight: 700;
            line-height: 1;
            margin-bottom: 0;
            color: #0f172a;
        }

        .progress-track {
            height: 10px;
            border-radius: 999px;
            background: #e9f1fb;
            overflow: hidden;
        }

        .progress-fill {
            display: block;
            height: 100%;
            border-radius: 999px;
            background: linear-gradient(90deg, #1e88e5, #1565c0);
        }

        .progress-fill-success {
            background: linear-gradient(90deg, #34a853, #1e8e3e);
        }

        h1 {
            margin: 0;
            font-size: 24px;
            line-height: 1.2;
        }

        p {
            color: var(--muted);
        }

        .btn-logout {
            background: rgba(255, 255, 255, 0.16);
            color: #fff;
            border: 1px solid rgba(255, 255, 255, 0.28);
            padding: 8px 12px;
        }

        .btn-logout:hover {
            background: rgba(255, 255, 255, 0.26);
        }

        .app-toast-container {
            z-index: 1100;
            width: min(380px, calc(100vw - 24px));
            gap: 10px;
        }

        .app-toast {
            box-shadow: 0 10px 24px rgba(15, 23, 42, 0.16);
            border-radius: 10px;
        }

        .logout-toast-actions {
            display: flex;
            justify-content: flex-end;
            gap: 8px;
            margin-top: 10px;
        }

        @media (max-width: 640px) {
            .app-toast-container {
                top: auto;
                right: 10px !important;
                left: 10px !important;
                bottom: 12px !important;
                width: auto;
            }

            .app-toast {
                box-shadow: 0 8px 20px rgba(15, 23, 42, 0.18);
            }

            .app-navbar .navbar-collapse {
                margin-top: 10px;
            }

            .brand-logo {
                width: 38px;
                height: 38px;
            }

            .brand-title {
                max-width: 220px;
            }

            .brand-subtitle {
                max-width: 220px;
            }
        }
    </style>
</head>
<body>
    <div class="toast-container position-fixed top-0 end-0 p-3 app-toast-container" id="toast-container">
        @if (session('error'))
            <div class="toast app-toast text-bg-danger border-0" role="alert" aria-live="assertive" aria-atomic="true" data-app-toast data-bs-delay="4200" data-bs-autohide="true">
                <div class="d-flex align-items-center">
                    <div class="toast-body">
                        <strong class="d-block mb-1">Akses Ditolak</strong>
                        <span>{{ session('error') }}</span>
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        @endif

        @if (session('success'))
            <div class="toast app-toast text-bg-success border-0" role="alert" aria-live="assertive" aria-atomic="true" data-app-toast data-bs-delay="3600" data-bs-autohide="true">
                <div class="d-flex align-items-center">
                    <div class="toast-body">
                        <strong class="d-block mb-1">Berhasil</strong>
                        <span>{{ session('success') }}</span>
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
                </div>
            </div>
        @endif
    </div>

    <header>
        <nav class="navbar navbar-expand-lg navbar-dark app-navbar">
            <div class="container app-shell">
                <a class="navbar-brand brand-wrap" href="{{ route('dashboard') }}" aria-label="Beranda Pendataan Peserta Diklat">
                    <img
                        src="{{ asset('images/logo-bbppmpv-bmti.png') }}"
                        alt="Logo BBPPMPV BMTI"
                        class="brand-logo"
                        loading="eager"
                    >
                    <span class="brand-text">
                        <span class="brand-title">Pendataan Peserta Diklat</span>
                        <span class="brand-subtitle">BBPPMPV BMTI</span>
                    </span>
                </a>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#appNavbar" aria-controls="appNavbar" aria-expanded="false" aria-label="Toggle navigation">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="appNavbar">
                    <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
                        <li class="nav-item"><a class="nav-link" href="{{ route('dashboard') }}">Dashboard</a></li>
                        <li class="nav-item"><a class="nav-link" href="{{ route('peserta.index') }}">Peserta</a></li>
                        @if (auth()->user()?->role === 'admin')
                            <li class="nav-item"><a class="nav-link" href="{{ route('users.index') }}">Kelola Akun</a></li>
                            <li class="nav-item"><a class="nav-link" href="{{ route('program-diklat.index') }}">Program Diklat</a></li>
                            <li class="nav-item"><a class="nav-link" href="{{ route('instruktur.index') }}">Instruktur</a></li>
                            <li class="nav-item"><a class="nav-link" href="{{ route('penempatan.index') }}">Penempatan</a></li>
                        @endif
                        <li class="nav-item"><a class="nav-link" href="{{ route('laporan.index') }}">Laporan</a></li>
                        <li class="nav-item mt-2 mt-lg-0 ms-lg-2">
                            <form action="{{ route('logout') }}" method="POST" class="m-0" data-logout-form>
                                @csrf
                                <button type="submit" class="btn btn-sm btn-logout">Logout</button>
                            </form>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    </header>

    <main class="container app-shell my-4">
        <div class="app-card">
            @yield('content')
        </div>
    </main>

    <div class="modal fade" id="actionConfirmModal" tabindex="-1" aria-labelledby="actionConfirmModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title" id="actionConfirmModalLabel">Konfirmasi Aksi</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body" id="actionConfirmMessage">
                    Apakah Anda yakin ingin melanjutkan aksi ini?
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Batal</button>
                    <button type="button" class="btn btn-primary" id="confirmActionButton">Lanjutkan</button>
                </div>
            </div>
        </div>
    </div>

    <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/8.2.0/mdb.umd.min.js"></script>
    <script>
        (function () {
            const bs = window.bootstrap || window.mdb;
            if (!bs) {
                return;
            }

            const toastContainer = document.getElementById('toast-container');
            const toasts = Array.from(document.querySelectorAll('[data-app-toast]'));
            const maxVisibleToasts = 3;

            const hideToast = (toast) => {
                if (!toast) {
                    return;
                }

                const toastInstance = bs.Toast.getOrCreateInstance(toast);
                toastInstance.hide();
            };

            const trimVisibleToasts = () => {
                const visibleToasts = Array.from(toastContainer.querySelectorAll('.toast.show'));
                if (visibleToasts.length > maxVisibleToasts) {
                    visibleToasts.slice(maxVisibleToasts).forEach((toast) => {
                        hideToast(toast);
                    });
                }
            };

            const registerToast = (toast) => {
                const toastInstance = bs.Toast.getOrCreateInstance(toast);
                toast.addEventListener('shown.bs.toast', trimVisibleToasts);
                toast.addEventListener('hidden.bs.toast', function () {
                    toast.remove();
                }, { once: true });
                trimVisibleToasts();
                toastInstance.show();
                return toastInstance;
            };

            toasts.forEach((toast) => {
                registerToast(toast);
            });

            const logoutForm = document.querySelector('[data-logout-form]');
            let logoutConfirmed = false;

            const removeExistingLogoutConfirm = () => {
                const existing = document.querySelector('[data-logout-confirm-toast]');
                if (existing) {
                    hideToast(existing);
                }
            };

            if (logoutForm) {
                logoutForm.addEventListener('submit', function (event) {
                    if (logoutConfirmed) {
                        return;
                    }

                    event.preventDefault();
                    removeExistingLogoutConfirm();

                    const confirmToast = document.createElement('div');
                    confirmToast.className = 'toast app-toast border bg-white';
                    confirmToast.dataset.appToast = '';
                    confirmToast.dataset.logoutConfirmToast = '';
                    confirmToast.setAttribute('role', 'alert');
                    confirmToast.setAttribute('aria-live', 'assertive');
                    confirmToast.setAttribute('aria-atomic', 'true');
                    confirmToast.dataset.bsAutohide = 'true';
                    confirmToast.dataset.bsDelay = '8000';
                    confirmToast.innerHTML = `
                        <div class="toast-header">
                            <strong class="me-auto">Konfirmasi Logout</strong>
                            <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
                        </div>
                        <div class="toast-body text-dark">
                            <p class="mb-0">Akhiri sesi sekarang?</p>
                            <div class="logout-toast-actions">
                                <button type="button" class="btn btn-sm btn-outline-secondary" data-logout-cancel>Batal</button>
                                <button type="button" class="btn btn-sm btn-danger" data-logout-confirm>Logout</button>
                            </div>
                        </div>
                    `;

                    toastContainer.prepend(confirmToast);
                    const confirmToastInstance = registerToast(confirmToast);

                    const cancelButton = confirmToast.querySelector('[data-logout-cancel]');
                    const confirmButton = confirmToast.querySelector('[data-logout-confirm]');

                    if (cancelButton) {
                        cancelButton.addEventListener('click', function () {
                            hideToast(confirmToast);
                        });
                    }

                    if (confirmButton) {
                        confirmButton.addEventListener('click', function () {
                            logoutConfirmed = true;
                            confirmToastInstance.hide();
                            setTimeout(function () {
                                logoutForm.requestSubmit();
                            }, 120);
                        });
                    }
                });
            }

            const actionModalElement = document.getElementById('actionConfirmModal');
            const actionModalTitle = document.getElementById('actionConfirmModalLabel');
            const actionConfirmMessage = document.getElementById('actionConfirmMessage');
            const confirmActionButton = document.getElementById('confirmActionButton');
            const deleteForms = Array.from(document.querySelectorAll('form[data-delete-confirm]'));
            const confirmLinks = Array.from(document.querySelectorAll('[data-confirm-link]'));
            let pendingAction = null;

            if (actionModalElement && confirmActionButton && (deleteForms.length > 0 || confirmLinks.length > 0)) {
                const actionModal = new bs.Modal(actionModalElement);

                const setActionModalContent = function (config) {
                    if (actionModalTitle) {
                        actionModalTitle.textContent = config.title;
                    }

                    if (actionConfirmMessage) {
                        actionConfirmMessage.textContent = config.message;
                    }

                    confirmActionButton.textContent = config.buttonText;
                    confirmActionButton.className = `btn ${config.buttonClass}`;
                };

                deleteForms.forEach(function (form) {
                    form.addEventListener('submit', function (event) {
                        event.preventDefault();
                        pendingAction = { type: 'form', form: form };
                        setActionModalContent({
                            title: 'Konfirmasi Hapus',
                            message: form.dataset.confirmMessage || 'Apakah Anda yakin ingin menghapus data ini?',
                            buttonText: 'Ya, Hapus',
                            buttonClass: 'btn-danger'
                        });
                        actionModal.show();
                    });
                });

                confirmLinks.forEach(function (link) {
                    link.addEventListener('click', function (event) {
                        event.preventDefault();
                        pendingAction = { type: 'link', href: link.getAttribute('href') };
                        setActionModalContent({
                            title: link.dataset.confirmTitle || 'Konfirmasi Aksi',
                            message: link.dataset.confirmMessage || 'Apakah Anda yakin ingin melanjutkan aksi ini?',
                            buttonText: link.dataset.confirmButtonText || 'Lanjutkan',
                            buttonClass: link.dataset.confirmButtonClass || 'btn-primary'
                        });
                        actionModal.show();
                    });
                });

                confirmActionButton.addEventListener('click', function () {
                    if (!pendingAction) {
                        return;
                    }

                    const action = pendingAction;
                    pendingAction = null;
                    actionModal.hide();

                    if (action.type === 'form' && action.form) {
                        action.form.submit();
                        return;
                    }

                    if (action.type === 'link' && action.href) {
                        window.location.href = action.href;
                    }
                });

                actionModalElement.addEventListener('hidden.bs.modal', function () {
                    pendingAction = null;
                });
            }
        })();
    </script>
</body>
</html>