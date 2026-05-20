<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo; // <-- Tambahkan import ini di atas

class Produk extends Model
{
    protected $fillable = [
        'user_id', // <-- WAJIB ditambahkan agar bisa disimpan saat penjual input produk
        'nama',
        'deskripsi',
        'stok',
        'harga',
        'kategori',
        'gambar',
    ];

    /**
     * Relasi: Satu produk ini dimiliki oleh satu User (Penjual)
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }
}