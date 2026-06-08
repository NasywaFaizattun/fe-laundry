import { useState, useEffect } from 'react';
import SidebarAdmin from '../../components/SidebarAdmin';
import api from '../../services/api';

const KelolaLayanan = () => {
  const [layananList, setLayananList] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ nama: '', harga: '', estimasi: '' });

  useEffect(() => {
    fetchLayanan();
  }, []);

  const fetchLayanan = async () => {
    try {
      const res = await api.get('/layanan');
      setLayananList(res.data.data);
    } catch (error) {
      console.error('Gagal ambil data layanan:', error);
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
      if (editingId) {
        await api.put(`/layanan/${editingId}`, formData);
        alert('Layanan berhasil diupdate');
      } else {
        await api.post('/layanan', formData);
        alert('Layanan berhasil ditambahkan');
      }
      setFormData({ nama: '', harga: '', estimasi: '' });
      setShowForm(false);
      setEditingId(null);
      fetchLayanan();
    } catch (error) {
      alert('Gagal menyimpan layanan');
    }
  };

  const handleEdit = (layanan) => {
    setFormData({ nama: layanan.nama, harga: layanan.harga, estimasi: layanan.estimasi });
    setEditingId(layanan.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (confirm('Yakin ingin menghapus layanan ini?')) {
      try {
        await api.delete(`/layanan/${id}`);
        alert('Layanan berhasil dihapus');
        fetchLayanan();
      } catch (error) {
        alert('Gagal menghapus layanan');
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
            <h1 className="text-xl font-semibold text-gray-800">Layanan Laundry</h1>
            <p className="text-sm text-gray-500 mt-0.5">Kelola jenis layanan dan harga</p>
          </div>
          <button onClick={() => { setShowForm(!showForm); setEditingId(null); setFormData({ nama: '', harga: '', estimasi: '' }); }} className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg text-sm hover:bg-[#1e2a3a] transition">{showForm ? 'Batal' : '+ Tambah Layanan'}</button>
        </div>

        {showForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-6">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">{editingId ? 'Edit Layanan' : 'Tambah Layanan Baru'}</h2>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input type="text" name="nama" placeholder="Nama Layanan" value={formData.nama} onChange={handleChange} className="border border-gray-200 rounded-lg p-2 text-sm" required />
              <input type="number" name="harga" placeholder="Harga per Kg" value={formData.harga} onChange={handleChange} className="border border-gray-200 rounded-lg p-2 text-sm" required />
              <input type="text" name="estimasi" placeholder="Estimasi (2-3 hari)" value={formData.estimasi} onChange={handleChange} className="border border-gray-200 rounded-lg p-2 text-sm" required />
              <div className="md:col-span-3"><button type="submit" className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg text-sm">Simpan</button></div>
            </form>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Nama Layanan</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Harga</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Estimasi</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Status</th>
                <th className="text-center px-4 py-3 text-xs font-medium text-gray-500">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {layananList.map((layanan) => (
                <tr key={layanan.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-700">{layanan.nama}</td>
                  <td className="px-4 py-3 text-gray-600">Rp {layanan.harga?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-500">{layanan.estimasi}</td>
                  <td className="px-4 py-3"><span className="px-2 py-0.5 text-xs bg-green-100 text-green-600 rounded-full">aktif</span></td>
                  <td className="px-4 py-3 text-center"><button onClick={() => handleEdit(layanan)} className="text-blue-600 hover:text-blue-800 text-sm mr-3">Edit</button><button onClick={() => handleDelete(layanan.id)} className="text-red-500 hover:text-red-700 text-sm">Hapus</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default KelolaLayanan;