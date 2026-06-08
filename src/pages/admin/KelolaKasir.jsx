import { useState, useEffect } from 'react';
import SidebarAdmin from '../../components/SidebarAdmin';
import api from '../../services/api';

const KelolaKasir = () => {
  const [kasirList, setKasirList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ nama: '', email: '', noTelp: '', password: '' });

  useEffect(() => {
    fetchKasir();
  }, []);

  const fetchKasir = async () => {
    try {
      const res = await api.get('/kasir');
      setKasirList(res.data.data);
    } catch (error) {
      console.error('Gagal ambil data kasir:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/kasir', formData);
      alert('Kasir berhasil ditambahkan!');
      setFormData({ nama: '', email: '', noTelp: '', password: '' });
      setShowForm(false);
      fetchKasir();
    } catch (error) {
      alert('Gagal menambahkan kasir');
    }
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus kasir ini?')) {
      try {
        await api.delete(`/kasir/${id}`);
        alert('Kasir berhasil dihapus!');
        fetchKasir();
      } catch (error) {
        alert('Gagal menghapus kasir');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <SidebarAdmin />
        <div className="flex-1 p-6">Memuat...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      
      <div className="flex-1 p-6">
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">Data Kasir</h1>
            <p className="text-sm text-gray-500 mt-0.5">Kelola akun kasir laundry</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg text-sm hover:bg-[#1e2a3a] transition"
          >
            {showForm ? 'Batal' : '+ Tambah Kasir'}
          </button>
        </div>

        {showForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Tambah Kasir Baru</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Nama Lengkap</label>
                <input type="text" name="nama" placeholder="Nama lengkap" value={formData.nama} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Email</label>
                <input type="email" name="email" placeholder="Email aktif" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Nomor Telepon</label>
                <input type="tel" name="noTelp" placeholder="0812-3456-7890" value={formData.noTelp} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">Password</label>
                <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" required />
              </div>
              <div className="md:col-span-2">
                <button type="submit" className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg text-sm hover:bg-[#1e2a3a] transition">Simpan Kasir</button>
              </div>
            </form>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Nama</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Email</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">No Telepon</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-gray-500">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {kasirList.map((kasir) => (
                <tr key={kasir.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-700">{kasir.nama}</td>
                  <td className="px-4 py-3 text-gray-500">{kasir.email}</td>
                  <td className="px-4 py-3 text-gray-500">{kasir.noTelp || '-'}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 text-xs bg-green-100 text-green-600 rounded-full">aktif</span>
                  </td>
                  <td className="px-4 py-3 text-center">
                    <button onClick={() => handleDelete(kasir.id)} className="text-red-500 hover:text-red-700 text-sm">Hapus</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default KelolaKasir;