import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard() {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />
            
            <style>{`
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
            `}</style>

            <h2 className="sr-only">Dashboard admin toko online</h2>

            {/* STATS CARDS */}
            <div className="stats">
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#EEEDFE' }}><i className="ti ti-currency-dollar" style={{ color: '#534AB7' }}></i></div>
                    <div className="stat-label">Total Pendapatan</div>
                    <div className="stat-value">Rp 48,2jt</div>
                    <div className="stat-change up"><i className="ti ti-trending-up"></i> +12% bulan ini</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#E1F5EE' }}><i className="ti ti-receipt" style={{ color: '#0F6E56' }}></i></div>
                    <div className="stat-label">Total Order</div>
                    <div className="stat-value">1.284</div>
                    <div className="stat-change up"><i className="ti ti-trending-up"></i> +8% bulan ini</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#FAEEDA' }}><i className="ti ti-box" style={{ color: '#854F0B' }}></i></div>
                    <div className="stat-label">Total Produk</div>
                    <div className="stat-value">342</div>
                    <div className="stat-change" style={{ color: 'var(--color-text-secondary)' }}>8 produk baru</div>
                </div>
                <div className="stat-card">
                    <div className="stat-icon" style={{ background: '#E6F1FB' }}><i className="ti ti-users" style={{ color: '#185FA5' }}></i></div>
                    <div className="stat-label">Pelanggan</div>
                    <div className="stat-value">5.731</div>
                    <div className="stat-change up"><i className="ti ti-trending-up"></i> +24 hari ini</div>
                </div>
            </div>

            {/* GRID GRAPH */}
            <div className="grid2">
                <div className="card">
                    <div className="card-title">Produk terlaris</div>
                    <div className="bar-wrap">
                        <div className="bar-row">
                            <span className="bar-label">Smartphone XYZ</span>
                            <div className="bar-bg"><div className="bar-fill" style={{ width: '85%' }}></div></div>
                            <span className="bar-val">Rp 17,5jt</span>
                        </div>
                        <div className="bar-row">
                            <span class="bar-label">Laptop ABC</span>
                            <div class="bar-bg"><div class="bar-fill" style={{ width: '72%', background: '#5DCAA5' }}></div></div>
                            <span class="bar-val">Rp 12,8jt</span>
                        </div>
                    </div>
                </div>

                <div className="card">
                    <div className="card-title">Status order</div>
                    <div className="donut-wrap">
                        <svg width="120" height="120" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="50" fill="none" stroke="#EEEDFE" strokeWidth="18"/>
                            <circle cx="60" cy="60" r="50" fill="none" stroke="#7F77DD" strokeWidth="18" strokeDasharray="176 138" strokeDashoffset="0" strokeLinecap="round"/>
                            <text x="60" y="55" textAnchor="middle" fontSize="18" fontWeight="500" fill="var(--color-text-primary)">1.284</text>
                        </svg>
                        <div className="legend">
                            <div className="legend-row"><span><span className="legend-dot" style={{ background: '#7F77DD' }}></span>Delivered</span><span style={{ fontWeight: 500 }}>56%</span></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* ORDER LIST */}
            <div className="card">
                <div className="card-title">Order terbaru</div>
                <div className="order-list">
                    <div className="order-row">
                        <div><div className="order-code">ORD-20260012</div><div className="order-name">Budi Santoso</div></div>
                        <span className="badge delivered">Delivered</span>
                        <div className="order-amount">Rp 3.585.000</div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}