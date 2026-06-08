import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const OrderOffline = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    nama: '', noTelp: '', alamat: '', layananId: '', beratKg: 1, jenisPakaian: '', catatan: ''
  });
  const [layananList, setLayananList] = useState([]);
  const [metodeBayar, setMetodeBayar] = useState('');
  const [bankTujuan, setBankTujuan] = useState('');
  const [loadingLayanan, setLoadingLayanan] = useState(true);

  useEffect(() => {
    fetchLayanan();
  }, []);

  const fetchLayanan = async () => {
    try {
      const res = await api.get('/layanan');
      setLayananList(res.data.data);
    } catch (error) {
      console.error('Gagal ambil layanan:', error);
    } finally {
      setLoadingLayanan(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!metodeBayar) {
      alert('Pilih metode pembayaran terlebih dahulu!');
      return;
    }
    
    setLoading(true);
    try {
      const orderRes = await api.post('/order/offline', formData);
      const orderId = orderRes.data.data.id;
      
      await api.post(`/pembayaran/${orderId}`, { 
        metode: metodeBayar,
        bankTujuan: metodeBayar === 'transfer' ? bankTujuan : null
      });
      
      alert('Order offline berhasil!');
      navigate('/kasir/tracking');
    } catch (error) {
      alert('Gagal menambahkan order');
    } finally {
      setLoading(false);
    }
  };

  const selectedLayanan = layananList.find(l => l.id === parseInt(formData.layananId));
  const totalHarga = selectedLayanan ? selectedLayanan.harga * (formData.beratKg || 1) : 0;

  if (loadingLayanan) return <div className="text-center py-10">Memuat data layanan...</div>;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-xl font-semibold text-gray-800">Order Offline</h1>
          <button onClick={() => navigate('/kasir/tracking')} className="text-sm text-gray-500 hover:text-gray-700">← Kembali ke Tracking</button>
        </div>
        <p className="text-sm text-gray-500 mb-5">Form untuk customer yang datang langsung ke toko</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
            <input type="text" name="nama" value={formData.nama} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">No Telepon <span className="text-red-500">*</span></label>
            <input type="tel" name="noTelp" value={formData.noTelp} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Alamat <span className="text-red-500">*</span></label>
            <textarea name="alamat" value={formData.alamat} onChange={handleChange} rows="2" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Layanan <span className="text-red-500">*</span></label>
            <select name="layananId" value={formData.layananId} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required>
              <option value="">Pilih layanan</option>
              {layananList.map(l => <option key={l.id} value={l.id}>{l.nama} - Rp {l.harga.toLocaleString()}/kg ({l.estimasi})</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Berat (kg) <span className="text-red-500">*</span></label>
            <input type="number" name="beratKg" value={formData.beratKg} onChange={handleChange} min="1" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Pakaian (Opsional)</label>
            <input type="text" name="jenisPakaian" value={formData.jenisPakaian} onChange={handleChange} placeholder="Contoh: Baju, Celana" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Catatan (Opsional)</label>
            <textarea name="catatan" value={formData.catatan} onChange={handleChange} rows="2" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
          </div>

          <div className="border-t pt-4">
            <label className="block text-sm font-medium text-gray-700 mb-3">Metode Pembayaran <span className="text-red-500">*</span></label>
            <div className="space-y-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="metode" value="cash" checked={metodeBayar === 'cash'} onChange={(e) => setMetodeBayar(e.target.value)} className="w-4 h-4" />
                <span className="text-sm">Cash (Tunai)</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio" name="metode" value="transfer" checked={metodeBayar === 'transfer'} onChange={(e) => setMetodeBayar(e.target.value)} className="w-4 h-4" />
                <span className="text-sm">Transfer Bank</span>
              </label>
              
              {metodeBayar === 'transfer' && (
                <div className="ml-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilih Bank</label>
                  <select value={bankTujuan} onChange={(e) => setBankTujuan(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg">
                    <option value="">Pilih bank</option>
                    <option value="BCA">BCA</option>
                    <option value="BNI">BNI</option>
                    <option value="BRI">BRI</option>
                  </select>
                </div>
              )}
            </div>
          </div>

          {selectedLayanan && (
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold mb-2">Ringkasan</h3>
              <div className="flex justify-between text-sm"><span>{selectedLayanan.nama}</span><span>Rp {selectedLayanan.harga.toLocaleString()}/kg</span></div>
              <div className="flex justify-between text-sm"><span>Berat</span><span>{formData.beratKg} kg</span></div>
              <div className="flex justify-between font-bold mt-2 pt-2 border-t"><span>Total</span><span>Rp {totalHarga.toLocaleString()}</span></div>
            </div>
          )}

          <div className="flex gap-3">
            <button type="button" onClick={() => navigate('/kasir/tracking')} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg">Batal</button>
            <button type="submit" disabled={loading} className="flex-1 bg-[#2c3e50] text-white py-2 rounded-lg">Simpan Order</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderOffline;