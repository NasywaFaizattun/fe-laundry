import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const PesananBaru = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [layananList, setLayananList] = useState([]);
  const [loadingLayanan, setLoadingLayanan] = useState(true);
  const [formData, setFormData] = useState({
    nama: user?.nama || '',
    noTelp: user?.noTelp || '',
    alamat: user?.alamat || '',
    layananId: '',
    beratKg: 1,
    jenisPakaian: '',
    catatan: ''
  });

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

  const handleLanjutkan = () => {
    if (!formData.nama) {
      alert('Nama wajib diisi!');
      return;
    }
    if (!formData.noTelp) {
      alert('No telepon wajib diisi!');
      return;
    }
    if (!formData.alamat) {
      alert('Alamat wajib diisi!');
      return;
    }
    if (!formData.layananId) {
      alert('Pilih layanan terlebih dahulu!');
      return;
    }
    
    localStorage.setItem('bookingData', JSON.stringify(formData));
    navigate('/customer/pembayaran');
  };

  const selectedLayanan = layananList.find(l => l.id === parseInt(formData.layananId));
  const totalHarga = selectedLayanan ? selectedLayanan.harga * (formData.beratKg || 1) : 0;

  if (loadingLayanan) return <div className="text-center py-10">Memuat...</div>;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-xl font-semibold mb-4">Pesanan Baru</h1>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Nama Lengkap <span className="text-red-500">*</span></label>
            <input type="text" name="nama" value={formData.nama} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">No Telepon <span className="text-red-500">*</span></label>
            <input type="tel" name="noTelp" value={formData.noTelp} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Alamat <span className="text-red-500">*</span></label>
            <textarea name="alamat" value={formData.alamat} onChange={handleChange} rows="2" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Jenis Layanan <span className="text-red-500">*</span></label>
            <select name="layananId" value={formData.layananId} onChange={handleChange} className="w-full px-3 py-2 border border-gray-300 rounded-lg" required>
              <option value="">Pilih layanan</option>
              {layananList.map(l => <option key={l.id} value={l.id}>{l.nama} - Rp {l.harga.toLocaleString()}/kg</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Berat (kg) <span className="text-red-500">*</span></label>
            <input type="number" name="beratKg" value={formData.beratKg} onChange={handleChange} min="1" step="0.1" className="w-full px-3 py-2 border border-gray-300 rounded-lg" required />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Jenis Pakaian (Opsional)</label>
            <input type="text" name="jenisPakaian" value={formData.jenisPakaian} onChange={handleChange} placeholder="Contoh: Kemeja, Celana" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Catatan (Opsional)</label>
            <textarea name="catatan" value={formData.catatan} onChange={handleChange} rows="2" placeholder="Contoh: Pakai pewangi" className="w-full px-3 py-2 border border-gray-300 rounded-lg" />
          </div>

          {selectedLayanan && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Ringkasan Pesanan</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span>{selectedLayanan.nama}</span><span>Rp {selectedLayanan.harga.toLocaleString()}/kg</span></div>
                <div className="flex justify-between"><span>Berat</span><span>{formData.beratKg} kg</span></div>
                <div className="flex justify-between font-bold mt-2 pt-2 border-t"><span>Total</span><span>Rp {totalHarga.toLocaleString()}</span></div>
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={() => navigate('/customer')} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg">Batal</button>
            <button type="button" onClick={handleLanjutkan} className="flex-1 bg-[#2c3e50] text-white py-2 rounded-lg hover:bg-[#1e2a3a]">Lanjutkan</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PesananBaru;