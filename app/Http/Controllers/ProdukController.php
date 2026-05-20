<?php

namespace App\Policies;

use App\Models\Produk;
use App\Models\User;

class ProdukPolicy
{
    /**
     * Hanya pemilik produk yang boleh melihat.
     */
    public function view(User $user, Produk $produk): bool
    {
        return $user->id === $produk->user_id;
    }

    /**
     * Hanya pemilik produk yang boleh mengedit.
     */
    public function update(User $user, Produk $produk): bool
    {
        return $user->id === $produk->user_id;
    }

    /**
     * Hanya pemilik produk yang boleh menghapus.
     */
    public function delete(User $user, Produk $produk): bool
    {
        return $user->id === $produk->user_id;
    }
}