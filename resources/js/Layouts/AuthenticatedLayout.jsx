import { Link, useForm } from '@inertiajs/react';

export default function AuthenticatedLayout({ children }) {
    const { post } = useForm();

    const handleLogout = (e) => {
        e.preventDefault();
        post(route('logout'));
    };

    return (
        <div style={{ backgroundColor: '#0b0f19', minHeight: '100vh', color: '#f9fafb', fontFamily: 'sans-serif' }}>
            {/* INJECT VARIABLE WARNA TEMA HITAM */}
            <style>{`
                :root {
                    --color-background-primary: #111827;
                    --color-background-secondary: #1f2937;
                    --color-background-tertiary: #0b0f19;
                    --color-border-tertiary: #374151;
                    --color-text-primary: #f9fafb;
                    --color-text-secondary: #9ca3af;
                    --color-text-tertiary: #6b7280;
                    --border-radius-md: 6px;
                    --border-radius-lg: 8px;
                }
                .sidebar{position:fixed;left:0;top:0;width:220px;height:100vh;background:var(--color-background-primary);border-right:0.5px solid var(--color-border-tertiary);padding:1.5rem 1rem;display:flex;flex-direction:column;gap:4px}
                .logo{font-size:16px;font-weight:500;color:var(--color-text-primary);margin-bottom:1.5rem;padding:0 0.5rem;display:flex;align-items:center;gap:8px}
                .logo i{font-size:20px;color:#534AB7}
                .nav-item{display:flex;align-items:center;gap:10px;padding:8px 12px;border-radius:var(--border-radius-md);font-size:14px;color:var(--color-text-secondary);cursor:pointer;transition:all 0.15s;text-decoration:none}
                .nav-item:hover{background:var(--color-background-secondary);color:var(--color-text-primary)}
                .nav-item.active{background:#EEEDFE;color:#534AB7;font-weight:500}
                .nav-label{font-size:11px;color:var(--color-text-tertiary);padding:8px 12px 4px;text-transform:uppercase;letter-spacing:0.05em}
                .main{margin-left:220px;padding:2rem;min-height:100vh;background:var(--color-background-tertiary)}
                .topbar{display:flex;align-items:center;justify-content:space-between;margin-bottom:2rem}
                .page-title{font-size:18px;font-weight:500;color:var(--color-text-primary)}
                .page-sub{font-size:13px;color:var(--color-text-secondary);margin-top:2px}
                .topbar-right{display:flex;align-items:center;gap:12px}
                .avatar{width:36px;height:36px;border-radius:50%;background:#EEEDFE;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:500;color:#534AB7}
                .sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
            `}</style>

            {/* SIDEBAR */}
            <div className="sidebar">
                <div className="logo"><i className="ti ti-shopping-bag"></i> TokoCrud</div>
                <Link href="/dashboard" className="nav-item active"><i className="ti ti-layout-dashboard"></i> Dashboard</Link>
                <div className="nav-label">Katalog</div>
                <div className="nav-item"><i className="ti ti-box"></i> Produk</div>
                <div className="nav-item"><i className="ti ti-category"></i> Kategori</div>
                <div className="nav-label">Transaksi</div>
                <div className="nav-item"><i className="ti ti-receipt"></i> Order</div>
                <div className="nav-item"><i className="ti ti-users"></i> Pelanggan</div>
                <div className="nav-label" style={{ marginTop: 'auto' }}>Akun</div>
                <div className="nav-item"><i className="ti ti-settings"></i> Pengaturan</div>
                
                {/* Tombol Logout Fungsi React */}
                <button onClick={handleLogout} className="nav-item" style={{ background: 'none', border: 'none', width: '100%', textAlgin: 'left' }}>
                    <i className="ti ti-logout"></i> Keluar
                </button>
            </div>

            {/* KONTEN UTAMA */}
            <div className="main">
                <div className="topbar">
                    <div>
                        <div className="page-title">Dashboard</div>
                        <div className="page-sub">Selamat datang kembali, Admin</div>
                    </div>
                    <div className="topbar-right">
                        <i className="ti ti-bell" style={{ fontSize: '20px', color: 'var(--color-text-secondary)' }}></i>
                        <div className="avatar">AD</div>
                    </div>
                </div>

                {/* Tempat Konten Halaman dimasukkan */}
                {children}
            </div>
        </div>
    );
}