<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Admin Dashboard - TokoCrud</title>
    
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@tabler/icons-webfont@latest/tabler-icons.min.css">
    
    <style>
        /* CSS ASLI DARI FILE HTML-MU */
        *{box-sizing:border-box;margin:0;padding:0}
        body{font-family: sans-serif; --font-sans: sans-serif;} /* fallback jika var tidak terbaca */
        
        /* Variabel warna default jika Laravel-mu belum menyediakannya */
        :root {
            --color-background-primary: #111827;   /* Hitam Pekat (Sidebar & Card) */
    --color-background-secondary: #1f2937; /* Abu-abu Gelap (Hover & Progress bar) */
    --color-background-tertiary: #0b0f19;  /* Hitam Kebiruan (Latar Belakang Utama) */
    --color-border-tertiary: #374151;      /* Garis Batas Gelap */
    --color-text-primary: #f9fafb;         /* Teks Utama Putih */
    --color-text-secondary: #9ca3af;       /* Teks Sekunder Abu-abu Terang */
    --color-text-tertiary: #6b7280;        /* Teks Label Abu-abu Redup */
    --border-radius-md: 6px;
    --border-radius-lg: 8px;
        }

        .sidebar{position:fixed;left:0;top:0;width:220px;height:100vh;background:var(--color-background-primary);border-right:0.5px solid var(--color-border-tertiary);padding:1.5rem 1rem;display:flex;flex-direction:column;gap:4px}
        .logo{font-size:16px;font-weight:500;color:var(--color-text-primary);margin-bottom:1.5rem;padding:0 0.5rem;display:flex;align-items:center;gap:8px}
        .logo i{font-size:20px;color:#534AB7}
        .nav-item{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:var(--border-radius-md);font-size:14px;color:var(--color-text-secondary);cursor:pointer;transition:all 0.15s}
        .nav-item:hover{background:var(--color-background-secondary);color:var(--color-text-primary)}
        .nav-item.active{background:#EEEDFE;color:#534AB7;font-weight:500}
        .nav-item i{font-size:18px}
        .nav-label{font-size:11px;color:var(--color-text-tertiary);padding:8px 12px 4px;text-transform:uppercase;letter-spacing:0.05em}
        
        .main{margin-left:220px;padding:2rem;min-height:100vh;background:var(--color-background-tertiary)}
        .topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:2rem}
        .page-title{font-size:18px;font-weight:500;color:var(--color-text-primary)}
        .page-sub{font-size:13px;color:var(--color-text-secondary);margin-top:2px}
        .topbar-right{display:flex;align-items:center;gap:12px}
        .avatar{width:36px;height:36px;border-radius:50%;background:#EEEDFE;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500;color:#534AB7}
        
        /* Utility styles untuk halaman internal */
        .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
    </style>
</head>
<body>

    <div class="sidebar">
      <div class="logo"><i class="ti ti-shopping-bag" aria-hidden="true"></i> TokoCrud</div>
      <div class="nav-item active"><i class="ti ti-layout-dashboard" aria-hidden="true"></i> Dashboard</div>
      <div class="nav-label">Katalog</div>
      <div class="nav-item"><i class="ti ti-box" aria-hidden="true"></i> Produk</div>
      <div class="nav-item"><i class="ti ti-category" aria-hidden="true"></i> Kategori</div>
      <div class="nav-label">Transaksi</div>
      <div class="nav-item"><i class="ti ti-receipt" aria-hidden="true"></i> Order</div>
      <div class="nav-item"><i class="ti ti-users" aria-hidden="true"></i> Pelanggan</div>
      <div class="nav-label" style="margin-top:auto">Akun</div>
      <div class="nav-item"><i class="ti ti-settings" aria-hidden="true"></i> Pengaturan</div>
      <form method="POST" action="{{ route('logout') }}" id="logout-form" style="display: none;">
    @csrf
</form>

<div class="nav-item" onclick="event.preventDefault(); document.getElementById('logout-form').submit();">
    <i class="ti ti-logout" aria-hidden="true"></i> 
    <span>Keluar</span>
</div>
    </div>

    <div class="main">
      
      <div class="topbar">
        <div>
          <div class="page-title">Dashboard</div>
          <div class="page-sub">Selamat datang kembali, Admin</div>
        </div>
        <div class="topbar-right">
          <i class="ti ti-bell" style="font-size:20px;color:var(--color-text-secondary)" aria-hidden="true"></i>
          <div class="avatar">AD</div>
        </div>
      </div>

      @yield('content')
      
    </div>

</body>
</html>