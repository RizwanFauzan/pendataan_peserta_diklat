<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login - Pendataan Peserta Diklat</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Material+Symbols+Outlined" rel="stylesheet">
    <link href="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/8.2.0/mdb.min.css" rel="stylesheet">
    <style>
        :root {
            --mdb-primary: #1565c0;
        }

        body {
            margin: 0;
            min-height: 100vh;
            font-family: "Plus Jakarta Sans", "Segoe UI", sans-serif;
            background:
                radial-gradient(circle at 15% 0%, rgba(30, 136, 229, 0.25), transparent 38%),
                radial-gradient(circle at 90% 90%, rgba(21, 101, 192, 0.2), transparent 30%),
                linear-gradient(150deg, #eef4fb, #f7fbff 55%, #edf3f9);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .login-card {
            border: 1px solid #dce6f2;
            border-radius: 18px;
            box-shadow: 0 18px 45px rgba(15, 23, 42, 0.16);
            overflow: hidden;
        }

        .login-headline {
            display: flex;
            align-items: center;
            gap: 10px;
            color: #0f4c92;
            font-size: 1.1rem;
            font-weight: 700;
            letter-spacing: 0.2px;
            margin-bottom: 0.25rem;
        }

        .material-symbols-outlined {
            font-size: 1.45rem;
        }

        .form-label {
            font-size: 0.82rem;
            font-weight: 600;
            color: #475569;
            margin-bottom: 0.35rem;
            letter-spacing: 0.2px;
        }

        .form-control {
            min-height: 44px;
            border-radius: 10px;
            border-color: #cfd9e6;
            background: #fbfdff;
        }

        .form-control:focus {
            border-color: #8ec2f4;
            box-shadow: 0 0 0 0.25rem rgba(21, 101, 192, 0.15);
        }

        .btn {
            border-radius: 10px;
            text-transform: none;
            font-weight: 600;
            letter-spacing: 0.2px;
        }
    </style>
</head>
<body>
    <div class="container py-4">
        <div class="row justify-content-center">
            <div class="col-12 col-sm-10 col-md-8 col-lg-5">
                <div class="card login-card">
                    <div class="card-body p-4 p-md-5">
                        <h1 class="login-headline"><span class="material-symbols-outlined">lock</span>Login Sistem</h1>
                        <p class="text-muted mb-4">Masuk ke aplikasi pendataan peserta diklat.</p>

                        @if ($errors->has('login'))
                            <div class="alert alert-danger" role="alert">{{ $errors->first('login') }}</div>
                        @endif

                        <form method="POST" action="{{ route('login.post') }}">
                            @csrf
                            <div class="mb-3">
                                <label for="username" class="form-label">Username</label>
                                <input id="username" type="text" name="username" value="{{ old('username') }}" class="form-control" required autofocus>
                            </div>

                            <div class="mb-4">
                                <label for="password" class="form-label">Password</label>
                                <input id="password" type="password" name="password" class="form-control" required>
                            </div>

                            <button type="submit" class="btn btn-primary w-100">Login</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <script type="text/javascript" src="https://cdnjs.cloudflare.com/ajax/libs/mdb-ui-kit/8.2.0/mdb.umd.min.js"></script>
</body>
</html>
