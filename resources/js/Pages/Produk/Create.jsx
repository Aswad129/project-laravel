import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Create({ auth }) {
    const { data, setData, post, processing, errors } = useForm({
        nama: '',
        deskripsi: '',
        harga: '',
        stok: '',
        kategori: '',
        gambar: null,
    });

    const [preview, setPreview] = useState(null);

    const handleGambar = (e) => {
        const file = e.target.files[0];
        setData('gambar', file);
        if (file) setPreview(URL.createObjectURL(file));
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('produk.store'), {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Tambah Produk" />
            <style>{`
                .card-dark{background:#1f2937;border-radius:12px;padding:1.5rem;border:1px solid #374151;max-width:600px}
                .form-label{font-size:13px;color:#9ca3af;margin-bottom:4px;display:block}
                .form-input{width:100%;background:#111827;border:1px solid #374151;border-radius:8px;padding:9px 12px;color:#f9fafb;font-size:13px;outline:none;box-sizing:border-box}
                .form-input:focus{border-color:#534AB7}
                .form-error{color:#f87171;font-size:11px;margin-top:3px}
                .btn-primary{background:#534AB7;color:#fff;padding:9px 20px;border-radius:8px;font-size:13px;border:none;cursor:pointer;width:100%}
                .btn-primary:hover{background:#4338ca}
                .upload-area{border:2px dashed #374151;border-radius:10px;padding:1.5rem;text-align:center;cursor:pointer;color:#6b7280;font-size:13px;transition:border 0.2s}
                .upload-area:hover{border-color:#534AB7;color:#a5b4fc}
                .preview-img{width:100%;max-height:200px;object-fit:cover;border-radius:8px;margin-top:10px}
            `}</style>

            <div className="card-dark">
                <div style={{ fontSize:'16px', fontWeight:'600', color:'#f9fafb', marginBottom:'1.5rem' }}>Tambah Produk</div>
                <form onSubmit={submit} style={{ display:'flex', flexDirection:'column', gap:'16px' }}>

                    {/* Upload Gambar */}
                    <div>
                        <label className="form-label">Gambar Produk</label>
                        <label className="upload-area" style={{ display:'block' }}>
                            <input type="file" accept="image/*" onChange={handleGambar} style={{ display:'none' }} />
                            {preview
                                ? <img src={preview} className="preview-img" alt="preview" />
                                : <div>📁 Klik untuk upload gambar<br/><span style={{fontSize:'11px'}}>JPG, PNG, max 2MB</span></div>
                            }
                        </label>
                        {errors.gambar && <div className="form-error">{errors.gambar}</div>}
                    </div>

                    <div>
                        <label className="form-label">Nama Produk</label>
                        <input type="text" className="form-input" value={data.nama} onChange={e => setData('nama', e.target.value)} placeholder="Contoh: Kaos Polos Hitam" />
                        {errors.nama && <div className="form-error">{errors.nama}</div>}
                    </div>

                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'12px' }}>
                        <div>
                            <label className="form-label">Harga (Rp)</label>
                            <input type="number" className="form-input" value={data.harga} onChange={e => setData('harga', e.target.value)} placeholder="50000" />
                            {errors.harga && <div className="form-error">{errors.harga}</div>}
                        </div>
                        <div>
                            <label className="form-label">Stok</label>
                            <input type="number" className="form-input" value={data.stok} onChange={e => setData('stok', e.target.value)} placeholder="10" />
                            {errors.stok && <div className="form-error">{errors.stok}</div>}
                        </div>
                    </div>

                    <div>
                        <label className="form-label">Kategori</label>
                        <input type="text" className="form-input" value={data.kategori} onChange={e => setData('kategori', e.target.value)} placeholder="Contoh: Pakaian" />
                    </div>

                    <div>
                        <label className="form-label">Deskripsi</label>
                        <textarea className="form-input" value={data.deskripsi} onChange={e => setData('deskripsi', e.target.value)} rows={3} placeholder="Deskripsi produk..." />
                    </div>

                    <button type="submit" className="btn-primary" disabled={processing}>
                        {processing ? 'Menyimpan...' : 'Simpan Produk'}
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}