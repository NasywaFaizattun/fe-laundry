import { useState, useEffect } from 'react';
import SidebarAdmin from '../../components/SidebarAdmin';
import api from '../../services/api';

const Target = () => {
  const [target, setTarget] = useState({ pendapatan: 1000000, order: 30 });
  const [formData, setFormData] = useState({ pendapatan: '', order: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTarget();
  }, []);

  const fetchTarget = async () => {
    try {
      const res = await api.get('/target');
      setTarget(res.data.data);
      setLoading(false);
    } catch (error) {
      console.error('Gagal ambil target:', error);
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      await api.put('/target', { pendapatan: parseInt(formData.pendapatan), order: parseInt(formData.order) });
      alert('Target berhasil disimpan!');
      fetchTarget();
      setFormData({ pendapatan: '', order: '' });
    } catch (error) {
      alert('Gagal menyimpan target');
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
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-800">Target Kasir</h1>
          <p className="text-sm text-gray-500 mt-0.5">Atur target harian untuk kasir</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Form Target</h2>
            <div className="mb-4">
              <label className="block text-xs text-gray-500 mb-1">Target Pendapatan Harian (Rp)</label>
              <input type="number" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={formData.pendapatan} onChange={(e) => setFormData({ ...formData, pendapatan: e.target.value })} placeholder="Contoh: 1000000" />
            </div>
            <div className="mb-4">
              <label className="block text-xs text-gray-500 mb-1">Target Order Harian</label>
              <input type="number" className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm" value={formData.order} onChange={(e) => setFormData({ ...formData, order: e.target.value })} placeholder="Contoh: 30" />
            </div>
            <button onClick={handleSave} className="w-full bg-[#2c3e50] text-white py-2 rounded-lg text-sm hover:bg-[#1e2a3a] transition">Simpan Target</button>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <h2 className="text-sm font-semibold text-gray-700 mb-4">Target Saat Ini</h2>
            <div className="space-y-3">
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Target Pendapatan</span>
                <span className="text-sm font-semibold text-gray-800">Rp {target.pendapatan?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-100">
                <span className="text-sm text-gray-500">Target Order</span>
                <span className="text-sm font-semibold text-gray-800">{target.order} order</span>
              </div>
            </div>
            <div className="mt-4 p-3 bg-gray-50 rounded-lg text-center text-xs text-gray-500">Target ini akan tampil di dashboard kasir</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Target;