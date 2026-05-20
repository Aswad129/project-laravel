<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class WelcomePenjual extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public $user) {}

    public function build()
    {
        return $this->subject('Selamat Bergabung di TokoCrud!')
                    ->html("
                        <div style='font-family:sans-serif;max-width:500px;margin:auto;padding:2rem;background:#f9fafb;border-radius:12px'>
                            <h2 style='color:#534AB7'>Selamat Bergabung, {$this->user->name}! 🎉</h2>
                            <p style='color:#374151'>Akun penjual kamu di <strong>TokoCrud</strong> telah berhasil dibuat.</p>
                            <p style='color:#374151'>Username kamu: <strong>{$this->user->username}</strong></p>
                            <p style='color:#374151'>Silakan login dan mulai tambahkan produkmu!</p>
                            <a href='".url('/login')."' style='display:inline-block;margin-top:1rem;background:#534AB7;color:#fff;padding:10px 24px;border-radius:8px;text-decoration:none'>Login Sekarang</a>
                            <p style='color:#9ca3af;font-size:12px;margin-top:2rem'>TokoCrud &copy; 2025</p>
                        </div>
                    ");
    }
}