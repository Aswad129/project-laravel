<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Login Admin - TokoCrud</title>
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
    
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body {
            font-family: sans-serif;
            background-color: #0b0f19; /* Hitam Kebiruan */
            color: #f9fafb;
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
        }
        .login-card {
            background: #111827; /* Hitam Pekat */
            border: 0.5px solid #374151;
            border-radius: 8px;
            padding: 2.5rem;
            width: 100%;
            max-width: 400px;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5);
        }
        .login-header {
            text-align: center;
            margin-bottom: 2rem;
        }
        .login-header i {
            font-size: 32px;
            color: #534AB7;
            margin-bottom: 0.5rem;
        }
        .login-header h2 {
            font-size: 20px;
            font-weight: 500;
        }
        .login-header p {
            font-size: 13px;
            color: #9ca3af;
            margin-top: 4px;
        }
        .form-group {
            margin-bottom: 1.25rem;
        }
        .form-label {
            display: block;
            font-size: 13px;
            color: #9ca3af;
            margin-bottom: 6px;
        }
        .form-input {
            width: 100%;
            padding: 10px 12px;
            background: #1f2937;
            border: 0.5px solid #374151;
            border-radius: 6px;
            color: #f9fafb;
            font-size: 14px;
            transition: all 0.2s;
        }
        .form-input:focus {
            outline: none;
            border-color: #534AB7;
            box-shadow: 0 0 0 2px rgba(83, 74, 183, 0.2);
        }
        .form-error {
            color: #e24b4a;
            font-size: 12px;
            margin-top: 4px;
        }
        .btn-login {
            width: 100%;
            padding: 12px;
            background: #534AB7;
            border: none;
            border-radius: 6px;
            color: white;
            font-size: 14px;
            font-weight: 500;
            cursor: pointer;
            transition: background 0.2s;
            margin-top: 0.5rem;
        }
        .btn-login:hover {
            background: #433a96;
        }
        .remember-me {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 13px;
            color: #9ca3af;
            cursor: pointer;
        }
        .remember-me input {
            accent-color: #534AB7;
        }
    </style>
</head>
<body>

    <div class="login-card">
        <div class="login-header">
            <i class="ti ti-shopping-bag"></i>
            <h2>Selamat Datang Kembali</h2>
            <p>Silakan masuk ke panel admin TokoCrud</p>
        </div>

        @if (session('status'))
            <div style="color: #5dcaa5; font-size: 13px; margin-bottom: 1rem; text-align: center;">
                {{ session('status') }}
            </div>
        @endif

        <form method="POST" action="{{ route('login') }}">
            @csrf

            <div class="form-group">
                <label for="email" class="form-label">Email Admin</label>
                <input id="email" class="form-input" type="email" name="email" value="{{ old('email') }}" required autofocus autocomplete="username">
                @error('email')
                    <div class="form-error">{{ $message }}</div>
                @enderror
            </div>

            <div class="form-group">
                <label for="password" class="form-label">Password</label>
                <input id="password" class="form-input" type="password" name="password" required autocomplete="current-password">
                @error('password')
                    <div class="form-error">{{ $message }}</div>
                @enderror
            </div>

            <div class="form-group" style="display: flex; justify-content: space-between; align-items: center;">
                <label for="remember_me" class="remember-me">
                    <input id="remember_me" type="checkbox" name="remember">
                    <span>Ingat Saya</span>
                </label>
            </div>

            <button type="submit" class="btn-login">
                Masuk ke Dashboard
            </button>
        </form>
    </div>

</body>
</html>