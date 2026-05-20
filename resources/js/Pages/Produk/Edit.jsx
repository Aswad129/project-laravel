import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';

export default function Edit({ auth, produk }) {
    const { data, setData, put, processing, errors } = useForm({
        nama: produk.nama,
        deskripsi: produk.deskripsi ?? '',
        harga: produk.harga,
        stok: produk.stok,
        kategori: produk.kategori ?? '',
    });

    const submit = (e) => {
        e.preventDefault();
        put(route('produk.update', produk.id));
    };

    return (
        <AuthenticatedLayout user={auth.user}>
            <Head title="Edit Produk" />
            <div className="py-12">
                <div className="max-w-2xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white shadow-sm sm:rounded-lg p-6">
                        <h2 className="text-2xl font-bold mb-6">Edit Produk</h2>
                        <form onSubmit={submit} className="space-y-4">
                            {[
                                { label: 'Nama Produk', field: 'nama', type: 'text' },
                                { label: 'Harga', field: 'harga', type: 'number' },
                                { label: 'Stok', field: 'stok', type: 'number' },
                                { label: 'Kategori', field: 'kategori', type: 'text' },
                            ].map(({ label, field, type }) => (
                                <div key={field}>
                                    <label className="block text-sm font-medium text-gray-700">{label}</label>
                                    <input
                                        type={type}
                                        value={data[field]}
                                        onChange={(e) => setData(field, e.target.value)}
                                        className="mt-1 block w-full border rounded p-2"
                                    />
                                    {errors[field] && <p className="text-red-500 text-xs mt-1">{errors[field]}</p>}
                                </div>
                            ))}
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
                                <textarea
                                    value={data.deskripsi}
                                    onChange={(e) => setData('deskripsi', e.target.value)}
                                    className="mt-1 block w-full border rounded p-2"
                                    rows={3}
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-yellow-500 text-white px-6 py-2 rounded hover:bg-yellow-600 disabled:opacity-50"
                            >
                                Update
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}