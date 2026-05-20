<?php

namespace App\Http\Controllers\Penjual;

use App\Http\Controllers\Controller;
use App\Mail\ResetCodeMail;
use App\Mail\WelcomePenjual;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;
use Inertia\Inertia;

class AuthController extends Controller
{
    // ── Register ──────────────────────────────
    public function registerForm()
    {
        return Inertia::render('Penjual/Register');
    }

    public function register(Request $request)
    {
        $request->validate([
            'name'     => 'required|string|max:255',
            'username' => 'required|string|max:50|unique:users|alpha_dash',
            'email'    => 'required|email|unique:users',
            'no_hp'    => 'required|string|max:15',
            'password' => ['required', 'min:6', 'confirmed', 'regex:/^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[\W_]).+$/'],
        ], [
            'password.regex' => 'Password harus kombinasi huruf, angka, dan simbol.',
        ]);

        $user = User::create([
            'name'     => $request->name,
            'username' => $request->username,
            'email'    => $request->email,
            'no_hp'    => $request->no_hp,
            'password' => Hash::make($request->password),
            'role'     => 'penjual',
        ]);

        Mail::to($user->email)->send(new WelcomePenjual($user));

        return redirect()->route('penjual.login')->with('success', 'Registrasi berhasil! Silakan login.');
    }

    // ── Login ──────────────────────────────────
    public function loginForm()
    {
        return Inertia::render('Penjual/Login');
    }

    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
        ]);

        $user = User::where('username', $request->username)
                    ->where('role', 'penjual')
                    ->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return back()->withErrors(['username' => 'Username atau password salah.']);
        }

        Auth::login($user);
        $request->session()->regenerate();
        return redirect()->route('dashboard');
    }

    // ── Lupa Password ──────────────────────────
    public function lupaForm()
    {
        return Inertia::render('Penjual/LupaPassword');
    }

    public function kirimKode(Request $request)
    {
        $request->validate(['email' => 'required|email|exists:users,email']);

        $user = User::where('email', $request->email)->where('role', 'penjual')->first();

        if (!$user) {
            return back()->withErrors(['email' => 'Email tidak ditemukan.']);
        }

        $code = strtoupper(Str::random(6));
        $user->update([
            'reset_code'            => $code,
            'reset_code_expires_at' => now()->addMinutes(10),
        ]);

        Mail::to($user->email)->send(new ResetCodeMail($code));

        return redirect()->route('penjual.verifikasi.form')->with('email', $request->email);
    }

    public function verifikasiForm()
    {
        return Inertia::render('Penjual/VerifikasiKode');
    }

    public function verifikasiKode(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code'  => 'required|string',
        ]);

        $user = User::where('email', $request->email)
                    ->where('reset_code', strtoupper($request->code))
                    ->where('reset_code_expires_at', '>=', now())
                    ->first();

        if (!$user) {
            return back()->withErrors(['code' => 'Kode salah atau sudah kadaluarsa.']);
        }

        return redirect()->route('penjual.reset.form')->with([
            'email' => $request->email,
            'code'  => $request->code,
        ]);
    }

    public function resetForm()
    {
        return Inertia::render('Penjual/ResetPassword');
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email'    => 'required|email',
            'code'     => 'required|string',
            'password' => ['required', 'min:6', 'confirmed', 'regex:/^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[\W_]).+$/'],
        ], [
            'password.regex' => 'Password harus kombinasi huruf, angka, dan simbol.',
        ]);

        $user = User::where('email', $request->email)
                    ->where('reset_code', strtoupper($request->code))
                    ->where('reset_code_expires_at', '>=', now())
                    ->first();

        if (!$user) {
            return back()->withErrors(['code' => 'Sesi reset tidak valid.']);
        }

        $user->update([
            'password'              => Hash::make($request->password),
            'reset_code'            => null,
            'reset_code_expires_at' => null,
        ]);

        return redirect()->route('penjual.login')->with('success', 'Password berhasil direset! Silakan login.');
    }

    // ── Logout ─────────────────────────────────
    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();
        return redirect()->route('penjual.login');
    }
}