<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Membuat data admin pertama
        User::create([
            'name' => 'Super Admin',
            'email' => 'admin0001@gmail.com',
            'password' => Hash::make('password123'), // Ganti sesuai password pilihanmu
            'email_verified_at' => now(),
        ]);
    }
}