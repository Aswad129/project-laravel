@extends('layouts.admin')

@section('content')
<style>
    /* CSS KHUSUS HALAMAN DASHBOARD */
    .stats{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;margin-bottom:1.5rem}
    .stat-card{background:var(--color-background-primary);border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-lg);padding:1.25rem}
    .stat-icon{width:36px;height:36px;border-radius:var(--border-radius-md);display:flex;align-items:center;justify-content:center;margin-bottom:1rem;font-size:18px}
    .stat-label{font-size:12px;color:var(--color-text-secondary);margin-bottom:4px}
    .stat-value{font-size:22px;font-weight:500;color:var(--color-text-primary)}
    .stat-change{font-size:12px;margin-top:4px}
    .up{color:#0F6E56}.down{color:#993C1D}
    .grid2{display:grid;grid-template-columns:1.6fr 1fr;gap:12px;margin-bottom:1.5rem}
    .card{background:var(--color-background-primary);border:0.5px solid var(--color-border-tertiary);border-radius:var(--border-radius-lg);padding:1.25rem}
    .card-title{font-size:14px;font-weight:500;color:var(--color-text-primary);margin-bottom:1rem}
    .bar-wrap{display:flex;flex-direction:column;gap:10px}
    .bar-row{display:flex;align-items:center;gap:10px;font-size:12px}
    .bar-label{width:80px;color:var(--color-text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .bar-bg{flex:1;height:8px;background:var(--color-background-secondary);border-radius:99px;overflow:hidden}
    .bar-fill{height:100%;border-radius:99px;background:#7F77DD}
    .bar-val{width:60px;text-align:right;color:var(--color-text-primary);font-weight:500}
    .order-list{display:flex;flex-direction:column;gap:8px}
    .order-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:0.5px solid var(--color-border-tertiary)}
    .order-row:last-child{border-bottom:none}
    .order-code{font-size:13px;font-weight:500;color:var(--color-text-primary)}
    .order-name{font-size:12px;color:var(--color-text-secondary);margin-top:2px}
    .badge{font-size:11px;padding:3px 10px;border-radius:99px;font-weight:500}
    .badge.delivered{background:#E1F5EE;color:#0F6E56}
    .badge.processing{background:#EEEDFE;color:#534AB7}
    .badge.pending{background:#FAEEDA;color:#854F0B}
    .badge.cancelled{background:#FCEBEB;color:#A32D2D}
    .order-amount{font-size:13px;font-weight:500;color:var(--color-text-primary);text-align:right}
    .donut-wrap{display:flex;flex-direction:column;align-items:center;gap:1rem}
    .legend{width:100%;display:flex;flex-direction:column;gap:6px}
    .legend-row{display:flex;align-items:center;justify-content:space-between;font-size:12px}
    .legend-dot{width:8px;height:8px;border-radius:50%;display:inline-block;margin-right:6px}
</style>

<h2 class="sr-only">Dashboard admin toko online dengan statistik penjualan, grafik produk terlaris, dan daftar order terbaru</h2>

<div class="stats">
    <div class="stat-card">
        <div class="stat-icon" style="background:#EEEDFE"><i class="ti ti-currency-dollar" style="color:#534AB7" aria-hidden="true"></i></div>
        <div class="stat-label">Total Pendapatan</div>
        <div class="stat-value">Rp 48,2jt</div>
        <div class="stat-change up"><i class="ti ti-trending-up" aria-hidden="true"></i> +12% bulan ini</div>
    </div>
    <div class="stat-card">
        <div class="stat-icon" style="background:#E1F5EE"><i class="ti ti-receipt" style="color:#0F6E56" aria-hidden="true"></i></div>
        <div class="stat-label">Total Order</div>
        <div class="stat-value">1.284</div>
        <div class="stat-change up"><i class="ti ti-trending-up" aria-hidden="true"></i> +8% bulan ini</div>
    </div>
    <div class="stat-card">
        <div class="stat-icon" style="background:#FAEEDA"><i class="ti ti-box" style="color:#854F0B" aria-hidden="true"></i></div>
        <div class="stat-label">Total Produk</div>
        <div class="stat-value">342</div>
        <div class="stat-change" style="color:var(--color-text-secondary)">8 produk baru</div>
    </div>
    <div class="stat-card">
        <div class="stat-icon" style="background:#E6F1FB"><i class="ti ti-users" style="color:#185FA5" aria-hidden="true"></i></div>
        <div class="stat-label">Pelanggan</div>
        <div class="stat-value">5.731</div>
        <div class="stat-change up"><i class="ti ti-trending-up" aria-hidden="true"></i> +24 hari ini</div>
    </div>
</div>

<div class="grid2">
    <div class="card">
        <div class="card-title">Produk terlaris</div>
        <div class="bar-wrap">
            <div class="bar-row">
                <span class="bar-label">Smartphone XYZ</span>
                <div class="bar-bg"><div class="bar-fill" style="width:85%"></div></div>
                <span class="bar-val">Rp 17,5jt</span>
            </div>
            <div class="bar-row">
                <span class="bar-label">Laptop ABC</span>
                <div class="bar-bg"><div class="bar-fill" style="width:72%;background:#5DCAA5"></div></div>
                <span class="bar-val">Rp 12,8jt</span>
            </div>
            <div class="bar-row">
                <span class="bar-label">Blender Portable</span>
                <div class="bar-bg"><div class="bar-fill" style="width:55%;background:#EF9F27"></div></div>
                <span class="bar-val">Rp 7,5jt</span>
            </div>
            <div class="bar-row">
                <span class="bar-label">Kaos Premium</span>
                <div class="bar-bg"><div class="bar-fill" style="width:40%;background:#D4537E"></div></div>
                <span class="bar-val">Rp 5,1jt</span>
            </div>
            <div class="bar-row">
                <span class="bar-label">Kopi Arabica</span>
                <div class="bar-bg"><div class="bar-fill" style="width:28%;background:#378ADD"></div></div>
                <span class="bar-val">Rp 3,2jt</span>
            </div>
        </div>
    </div>

    <div class="card">
        <div class="card-title">Status order</div>
        <div class="donut-wrap">
            <svg width="120" height="120" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#EEEDFE" stroke-width="18"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#7F77DD" stroke-width="18" stroke-dasharray="176 138" stroke-dashoffset="0" stroke-linecap="round"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#5DCAA5" stroke-width="18" stroke-dasharray="88 226" stroke-dashoffset="-176" stroke-linecap="round"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#EF9F27" stroke-width="18" stroke-dasharray="44 270" stroke-dashoffset="-264" stroke-linecap="round"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#E24B4A" stroke-width="18" stroke-dasharray="6 308" stroke-dashoffset="-308" stroke-linecap="round"/>
                <text x="60" y="55" text-anchor="middle" font-size="18" font-weight="500" fill="var(--color-text-primary)">1.284</text>
                <text x="60" y="70" text-anchor="middle" font-size="10" fill="var(--color-text-secondary)">order</text>
            </svg>
            <div class="legend">
                <div class="legend-row"><span><span class="legend-dot" style="background:#7F77DD"></span>Delivered</span><span style="font-weight:500">56%</span></div>
                <div class="legend-row"><span><span class="legend-dot" style="background:#5DCAA5"></span>Processing</span><span style="font-weight:500">28%</span></div>
                <div class="legend-row"><span><span class="legend-dot" style="background:#EF9F27"></span>Pending</span><span style="font-weight:500">14%</span></div>
                <div class="legend-row"><span><span class="legend-dot" style="background:#E24B4A"></span>Cancelled</span><span style="font-weight:500">2%</span></div>
            </div>
        </div>
    </div>
</div>

<div class="card">
    <div class="card-title">Order terbaru</div>
    <div class="order-list">
        <div class="order-row">
            <div><div class="order-code">ORD-20260012</div><div class="order-name">Budi Santoso</div></div>
            <span class="badge delivered">Delivered</span>
            <div class="order-amount">Rp 3.585.000</div>
        </div>
        <div class="order-row">
            <div><div class="order-code">ORD-20260011</div><div class="order-name">Siti Rahayu</div></div>
            <span class="badge processing">Processing</span>
            <div class="order-amount">Rp 120.000</div>
        </div>
        <div class="order-row">
            <div><div class="order-code">ORD-20260010</div><div class="order-name">Ahmad Fauzi</div></div>
            <span class="badge pending">Pending</span>
            <div class="order-amount">Rp 850.000</div>
        </div>
        <div class="order-row">
            <div><div class="order-code">ORD-20260009</div><div class="order-name">Dewi Lestari</div></div>
            <span class="badge delivered">Delivered</span>
            <div class="order-amount">Rp 175.000</div>
        </div>
        <div class="order-row">
            <div><div class="order-code">ORD-20260008</div><div class="order-name">Rizky Pratama</div></div>
            <span class="badge cancelled">Cancelled</span>
            <div class="order-amount">Rp 250.000</div>
        </div>
    </div>
</div>
@endsection