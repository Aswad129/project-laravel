import { Head, useForm, Link } from '@inertiajs/react';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        name: '', username: '', email: '', no_hp: '', password: '', password_confirmation: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('penjual.register'));
    };

    return (
        <>
            <Head title="Daftar Penjual" />
            <style>{`
                *{box-sizing:border-box;margin:0;padding:0}
                body{background:#0b0f19;font-family:sans-serif}
                .wrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem}
                .card{background:#1f2937;border-radius:16px;padding:2rem;width:100%;max-width:480px;border:1px solid #374151}
                .title{font-size:22px;font-weight:700;color:#f9fafb;margin-bottom:4px}
                .sub{font-size:13px;color:#6b7280;margin-bottom:1.5rem}
                .label{font-size:12px;color:#9ca3af;margin-bottom:4px;display:block}
                .input{width:100%;background:#111827;border:1px solid #374151;border-radius:8px;padding:10px 12px;color:#f9fafb;font-size:13px;outline:none}
                .input:focus{border-color:#534AB7}
                .error{color:#f87171;font-size:11px;margin-top:3px}
                .btn{width:100%;background:#534AB7;color:#fff;border:none;padding:11px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;margin-top:8px}
                .btn:hover{background:#4338ca}
                .btn:disabled{opacity:0.6}
                .link{color:#818cf8;font-size:13px;text-decoration:none}
                .link:hover{text-decoration:underline}
                .grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px}
            `}</style>
            <div className="wrap">
                <div className="card">
                    <div className="title">Daftar sebagai Penjual</div>
                    <div className="sub">Buat akun untuk mulai berjualan di TokoCrud</div>
                    <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:'14px'}}>
                        <div className="grid2">
                            <div>
                                <label className="label">Nama Lengkap</label>
                                <input className="input" value={data.name} onChange={e=>setData('name',e.target.value)} placeholder="John Doe" />
                                {errors.name && <div className="error">{errors.name}</div>}
                            </div>
                            <div>
                                <label className="label">Username</label>
                                <input className="input" value={data.username} onChange={e=>setData('username',e.target.value)} placeholder="johndoe" />
                                {errors.username && <div className="error">{errors.username}</div>}
                            </div>
                        </div>
                        <div>
                            <label className="label">Email Aktif</label>
                            <input className="input" type="email" value={data.email} onChange={e=>setData('email',e.target.value)} placeholder="john@email.com" />
                            {errors.email && <div className="error">{errors.email}</div>}
                        </div>
                        <div>
                            <label className="label">Nomor HP</label>
                            <input className="input" value={data.no_hp} onChange={e=>setData('no_hp',e.target.value)} placeholder="08xxxxxxxxxx" />
                            {errors.no_hp && <div className="error">{errors.no_hp}</div>}
                        </div>
                        <div className="grid2">
                            <div>
                                <label className="label">Password</label>
                                <input className="input" type="password" value={data.password} onChange={e=>setData('password',e.target.value)} placeholder="Min 6 karakter" />
                                {errors.password && <div className="error">{errors.password}</div>}
                            </div>
                            <div>
                                <label className="label">Konfirmasi Password</label>
                                <input className="input" type="password" value={data.password_confirmation} onChange={e=>setData('password_confirmation',e.target.value)} placeholder="Ulangi password" />
                            </div>
                        </div>
                        <div style={{fontSize:'11px',color:'#6b7280'}}>⚠️ Password harus min. 6 karakter dengan kombinasi huruf, angka & simbol</div>
                        <button className="btn" type="submit" disabled={processing}>{processing ? 'Mendaftar...' : 'Daftar Sekarang'}</button>
                        <div style={{textAlign:'center',fontSize:'13px',color:'#6b7280'}}>
                            Sudah punya akun? <Link href={route('penjual.login')} className="link">Login di sini</Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}