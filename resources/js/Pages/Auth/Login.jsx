import { useEffect } from 'react';
import { Head, useForm } from '@inertiajs/react';

export default function Login({ status }) {
    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    useEffect(() => {
        return () => {
            reset('password');
        };
    }, []);

    const submit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <div style={{ backgroundColor: '#0b0f19', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f9fafb', fontFamily: 'sans-serif' }}>
            <Head title="Log In Admin" />

            <style>{`
                .login-card { background: #111827; border: 0.5px solid #374151; border-radius: 8px; padding: 2.5rem; width: 100%; max-width: 400px; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.5); }
                .login-header { text-align: center; margin-bottom: 2rem; }
                .login-header h2 { font-size: 20px; font-weight: 500; margin-top: 10px; }
                .login-header p { font-size: 13px; color: #9ca3af; margin-top: 4px; }
                .form-group { margin-bottom: 1.25rem; }
                .form-label { display: block; font-size: 13px; color: #9ca3af; margin-bottom: 6px; }
                .form-input { width: 100%; padding: 10px 12px; background: #1f2937; border: 0.5px solid #374151; border-radius: 6px; color: #f9fafb; font-size: 14px; }
                .form-input:focus { outline: none; border-color: #534AB7; }
                .form-error { color: #e24b4a; font-size: 12px; margin-top: 4px; }
                .btn-login { width: 100%; padding: 12px; background: #534AB7; border: none; border-radius: 6px; color: white; font-size: 14px; font-weight: 500; cursor: pointer; margin-top: 0.5rem; }
                .btn-login:disabled { opacity: 0.5; cursor: not-allowed; }
                .remember-me { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #9ca3af; }
            `}</style>

            <div className="login-card">
                <div className="login-header">
                    <h2 style={{ color: '#534AB7' }}><span style={{ border: '2px solid #534AB7', padding: '2px 8px', borderRadius: '4px' }}>TC</span></h2>
                    <h2>Selamat Datang</h2>
                    <p>Silakan masuk ke panel admin Toko</p>
                </div>

                {status && <div style={{ color: '#5dcaa5', fontSize: '13px', marginBottom: '1rem', textAlign: 'center' }}>{status}</div>}

                <form onSubmit={submit}>
                    <div className="form-group">
                        <label className="form-label">Email Admin</label>
                        <input
                            type="email"
                            name="email"
                            value={data.email}
                            className="form-input"
                            onChange={(e) => setData('email', e.target.value)}
                            required
                        />
                        {errors.email && <div className="form-error">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                        <label className="form-label">Password</label>
                        <input
                            type="password"
                            name="password"
                            value={data.password}
                            className="form-input"
                            onChange={(e) => setData('password', e.target.value)}
                            required
                        />
                        {errors.password && <div className="form-error">{errors.password}</div>}
                    </div>

                    <div className="form-group">
                        <label className="remember-me">
                            <input
                                type="checkbox"
                                name="remember"
                                checked={data.remember}
                                onChange={(e) => setData('remember', e.target.checked)}
                                style={{ accentColor: '#534AB7' }}
                            />
                            <span>Ingat Saya</span>
                        </label>
                    </div>

                    <button className="btn-login" disabled={processing}>
                        {processing ? 'Memproses...' : 'Masuk ke Dashboard'}
                    </button>
                </form>
            </div>
        </div>
    );
}