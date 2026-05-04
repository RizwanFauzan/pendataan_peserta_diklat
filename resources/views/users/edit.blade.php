<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}">
    <title>Edit Akun</title>
</head>
<body>
    <div id="mui-users-form-root"></div>

    <script>
        window.__MUI_USERS_FORM_DATA__ = {
            mode: 'edit',
            user: { username: @json(auth()->user()->username), role: @json(auth()->user()->role) },
            links: {
                dashboard: @json(route('dashboard')),
                peserta: @json(route('peserta.index')),
                logout: @json(route('logout')),
                users: @json(route('users.index')),
                usersUpdate: @json(route('users.update', $user)),
                programDiklat: @json(route('program-diklat.index')),
                trainer: @json(route('instruktur.index')),
                placement: @json(route('penempatan.index')),
            },
            form: {
                username: @json(old('username', $user->username)),
                email: @json(old('email', $user->email)),
                role: @json(old('role', $user->role)),
            },
            errors: {
                username: @json($errors->first('username')),
                email: @json($errors->first('email')),
                role: @json($errors->first('role')),
                password: @json($errors->first('password')),
            }
        };
    </script>

    @vite(['resources/css/app.css', 'resources/js/users-form-page.js'])
</body>
</html>
