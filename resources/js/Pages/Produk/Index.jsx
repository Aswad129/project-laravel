import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';

export default function Index({ auth, produks }) {
    const hapus = (id) => {
        if (confirm('Yakin ingin menghapus produk ini?')) {
            router.delete(route('produk.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Produk" />
            <style>{`
                .card-dark{background:#1f2937;border-radius:12px;padding:1.5rem;border:1px solid #374151}
                .btn-primary{background:#534AB7;color:#fff;padding:8px 16px;border-radius:8px;font-size:13px;text-decoration:none;display:inline-flex;align-items:center;gap:6px;border:none;cursor:pointer}
                .btn-primary:hover{background:#4338ca}
                .btn-warning{background:#d97706;color:#fff;padding:5px 12px;border-radius:6px;font-size:12px;text-decoration:none;border:none;cursor:pointer}
                .btn-warning:hover{background:#b45309}
                .btn-danger{background:#dc2626;color:#fff;padding:5px 12px;border-radius:6px;font-size:12px;border:none;cursor:pointer}
                .btn-danger:hover{background:#b91c1c}
                .tbl{width:100%;border-collapse:collapse;font-size:13px}
                .tbl th{padding:10px 14px;text-align:left;color:#9ca3af;font-weight:500;border-bottom:1px solid #374151}
                .tbl td{padding:10px 14px;color:#f9fafb;border-bottom:1px solid #1f2937}
                .tbl tr:hover td{background:#111827}
                .badge{display:inline-block;padding:2px 10px;border-radius:99px;font-size:11px;background:#374151;color:#d1d5db}
                .empty{text-align:center;padding:3rem;color:#6b7280}
                .prod-img{width:40px;height:40px;object-fit:cover;border-radius:6px;background:#374151}
                .prod-img-placeholder{width:40px;height:40px;border-radius:6px;background:#374151;display:flex;align-items:center;justify-content:center;color:#6b7280;font-size:18px}
            `}</style>

            <div className="card-dark">
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'1.5rem' }}>
                    <div>
                        <div style={{ fontSize:'16px', fontWeight:'600', color:'#f9fafb' }}>Daftar Produk</div>
                        <div style={{ fontSize:'12px', color:'#6b7280', marginTop:'2px' }}>{produks.total} produk terdaftar</div>
                    </div>
                    <Link href={route('produk.create')} className="btn-primary">
                        + Tambah Produk
                    </Link>
                </div>

                <table className="tbl">
                    <thead>
                        <tr>
                            <th>Gambar</th>
                            <th>Nama</th>
                            <th>Kategori</th>
                            <th>Harga</th>
                            <th>Stok</th>
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                        {produks.data.length === 0 ? (
                            <tr><td colSpan={6} className="empty">Belum ada produk</td></tr>
                        ) : produks.data.map((p) => (
                            <tr key={p.id}>
                                <td>
                                    {p.gambar
                                        ? <img src={`/storage/${p.gambar}`} className="prod-img" alt={p.nama} />
                                        : <div className="prod-img-placeholder">📦</div>
                                    }
                                </td>
                                <td>{p.nama}</td>
                                <td><span className="badge">{p.kategori ?? '-'}</span></td>
                                <td>Rp {Number(p.harga).toLocaleString('id-ID')}</td>
                                <td>{p.stok}</td>
                                <td style={{ display:'flex', gap:'6px' }}>
                                    <Link href={route('produk.edit', p.id)} className="btn-warning">Edit</Link>
                                    <button onClick={() => hapus(p.id)} className="btn-danger">Hapus</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}