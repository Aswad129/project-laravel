import { Head, useForm, Link, usePage } from '@inertiajs/react';

export default function Login() {
    const { flash } = usePage().props;
    const { data, setData, post, processing, errors } = useForm({
        username: '', password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('penjual.login'));
    };

    return (
        <>
            <Head title="Login Penjual" />
            <style>{`
                body{background:#0b0f19;font-family:sans-serif}
                .wrap{min-height:100vh;display:flex;align-items:center;justify-content:center}
                .card{background:#1f2937;border-radius:16px;padding:2rem;width:100%;max-width:400px;border:1px solid #374151}
                .title{font-size:22px;font-weight:700;color:#f9fafb;margin-bottom:4px}
                .sub{font-size:13px;color:#6b7280;margin-bottom:1.5rem}
                .label{font-size:12px;color:#9ca3af;margin-bottom:4px;display:block}
                .input{width:100%;background:#111827;border:1px solid #374151;border-radius:8px;padding:10px 12px;color:#f9fafb;font-size:13px;outline:none;box-sizing:border-box}
                .input:focus{border-color:#534AB7}
                .error{color:#f87171;font-size:11px;margin-top:3px}
                .success{background:#064e3b;color:#6ee7b7;padding:10px 14px;border-radius:8px;font-size:13px;margin-bottom:1rem}
                .btn{width:100%;background:#534AB7;color:#fff;border:none;padding:11px;border-radius:8px;font-size:14px;font-weight:500;cursor:pointer;margin-top:8px}
                .btn:hover{background:#4338ca}
                .link{color:#818cf8;font-size:13px;text-decoration:none}
                .link:hover{text-decoration:underline}
            `}</style>
            <div className="wrap">
                <div className="card">
                    <div className="title">Login Penjual</div>
                    <div className="sub">Masuk ke dashboard toko kamu</div>
                    {flash?.success && <div className="success">✅ {flash.success}</div>}
                    <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:'14px'}}>
                        <div>
                            <label className="label">Username</label>
                            <input className="input" value={data.username} onChange={e=>setData('username',e.target.value)} placeholder="username kamu" />
                            {errors.username && <div className="error">{errors.username}</div>}
                        </div>
                        <div>
                            <label className="label">Password</label>
                            <input className="input" type="password" value={data.password} onChange={e=>setData('password',e.target.value)} placeholder="••••••••" />
                            {errors.password && <div className="error">{errors.password}</div>}
                        </div>
                        <div style={{textAlign:'right'}}>
                            <Link href={route('penjual.lupa')} className="link">Lupa password?</Link>
                        </div>
                        <button className="btn" type="submit" disabled={processing}>{processing ? 'Masuk...' : 'Login'}</button>
                        <div style={{textAlign:'center',fontSize:'13px',color:'#6b7280'}}>
                            Belum punya akun? <Link href={route('penjual.register')} className="link">Daftar di sini</Link>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}