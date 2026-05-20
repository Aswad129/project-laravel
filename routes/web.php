<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProdukController;
use App\Http\Controllers\Penjual\AuthController as PenjualAuth;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Route Publik / Buyer
|--------------------------------------------------------------------------
*/

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin'       => Route::has('login'),
        'canRegister'    => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion'     => PHP_VERSION,
    ]);
});

// Dashboard buyer (Inertia — bawaan Breeze, biarkan apa adanya)
Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

/*
|--------------------------------------------------------------------------
| Route Penjual
|--------------------------------------------------------------------------
*/

Route::prefix('penjual')->name('penjual.')->group(function () {

    // --- Auth (publik, tidak perlu login) ---
    Route::get('/register',        [PenjualAuth::class, 'registerForm'])->name('register');
    Route::post('/register',       [PenjualAuth::class, 'register']);
    Route::get('/login',           [PenjualAuth::class, 'loginForm'])->name('login');
    Route::post('/login',          [PenjualAuth::class, 'login']);
    Route::post('/logout',         [PenjualAuth::class, 'logout'])->name('logout');

    Route::get('/lupa-password',   [PenjualAuth::class, 'lupaForm'])->name('lupa');
    Route::post('/kirim-kode',     [PenjualAuth::class, 'kirimKode'])->name('kirim-kode');
    Route::get('/verifikasi',      [PenjualAuth::class, 'verifikasiForm'])->name('verifikasi.form');
    Route::post('/verifikasi',     [PenjualAuth::class, 'verifikasiKode'])->name('verifikasi');
    Route::get('/reset-password',  [PenjualAuth::class, 'resetForm'])->name('reset.form');
    Route::post('/reset-password', [PenjualAuth::class, 'resetPassword'])->name('reset');

    // --- Area terproteksi penjual ---
    Route::middleware('auth.penjual')->group(function () {

        // Dashboard penjual
        Route::get('/dashboard', [ProdukController::class, 'dashboard'])->name('dashboard');

        // CRUD Produk
        Route::resource('produk', ProdukController::class);
    });
});

require __DIR__.'/auth.php';