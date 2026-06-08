import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { HiOutlineCheckCircle } from 'react-icons/hi';

const Pembayaran = () => {
  const navigate = useNavigate();
  const [bookingData, setBookingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [metodeBayar, setMetodeBayar] = useState('');
  const [bankTujuan, setBankTujuan] = useState('');
  const [buktiTransfer, setBuktiTransfer] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    const data = localStorage.getItem('bookingData');
    if (!data) {
      navigate('/customer/pesanan-baru');
      return;
    }
    setBookingData(JSON.parse(data));
  }, [navigate]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setBuktiTransfer(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBayar = async () => {
    if (!metodeBayar) {
      alert('Pilih metode pembayaran!');
      return;
    }
    if (metodeBayar === 'transfer' && !buktiTransfer) {
      alert('Upload bukti transfer terlebih dahulu!');
      return;
    }

    setLoading(true);
    try {
      const orderRes = await api.post('/order/online', bookingData);
      const orderId = orderRes.data.data.id;

      const paymentRes = await api.post(`/pembayaran/${orderId}`, {
        metode: metodeBayar,
        bankTujuan: metodeBayar === 'transfer' ? bankTujuan : null
      });

      const paymentId = paymentRes.data.data.id;

      if (metodeBayar === 'transfer' && buktiTransfer) {
        const formData = new FormData();
        formData.append('bukti', buktiTransfer);
        await api.put(`/pembayaran/${paymentId}/upload`, formData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      setShowSuccess(true);
      localStorage.removeItem('bookingData');
      setTimeout(() => navigate('/customer'), 2000);
    } catch (error) {
      alert('Gagal memproses pembayaran: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  if (!bookingData) return <div className="text-center py-10">Memuat data pesanan...</div>;

  const totalHarga = (bookingData.beratKg * 5000).toLocaleString();

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h1 className="text-xl font-semibold mb-4">Pembayaran Online</h1>

        <div className="mb-4 p-3 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-500 font-medium mb-2">Detail Pesanan</p>
          <p className="text-sm"><span className="text-gray-500">Nama:</span> {bookingData.nama}</p>
          <p className="text-sm"><span className="text-gray-500">No Telepon:</span> {bookingData.noTelp}</p>
          <p className="text-sm"><span className="text-gray-500">Alamat:</span> {bookingData.alamat}</p>
          <p className="text-sm"><span className="text-gray-500">Berat:</span> {bookingData.beratKg} kg</p>
          <p className="text-lg font-bold mt-2">Total: Rp {totalHarga}</p>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Metode Pembayaran</label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer p-2 border rounded-lg hover:bg-gray-50">
              <input type="radio" value="transfer" checked={metodeBayar === 'transfer'} onChange={(e) => setMetodeBayar(e.target.value)} />
              <div>
                <p className="font-medium">Transfer Bank</p>
                <p className="text-xs text-gray-400">Transfer ke rekening kami</p>
              </div>
            </label>
          </div>
        </div>

        {metodeBayar === 'transfer' && (
          <>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Pilih Bank</label>
              <select value={bankTujuan} onChange={(e) => setBankTujuan(e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-[#2c3e50]">
                <option value="">Pilih bank</option>
                <option value="BCA">BCA Transfer - No. Rek: 1234567890</option>
                <option value="BNI">BNI Transfer - No. Rek: 0987654321</option>
                <option value="BRI">BRI Transfer - No. Rek: 1122334455</option>
                <option value="Mandiri">Mandiri Transfer - No. Rek: 5566778899</option>
              </select>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Upload Bukti Transfer</label>
              
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="w-full text-sm text-gray-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-700 hover:file:bg-gray-200 cursor-pointer"
                />
              </div>
              
              {previewImage && (
                <div className="mt-3">
                  <p className="text-xs text-green-600 mb-1">✓ Bukti terupload</p>
                  <img src={previewImage} alt="Bukti Transfer" className="w-32 h-32 object-cover rounded-lg border border-gray-200" />
                </div>
              )}
              
              <p className="text-xs text-gray-400 mt-2">Upload screenshot bukti transfer (jpg/png, maks 2MB)</p>
            </div>
          </>
        )}

        <div className="bg-blue-50 p-3 rounded-lg mb-4">
          <p className="text-sm text-blue-700">
            💡 <span className="font-semibold">Informasi Pembayaran</span><br />
            • Transfer sesuai total yang tertera<br />
            • Upload bukti transfer setelah melakukan pembayaran<br />
          </p>
        </div>

        <div className="flex gap-3">
          <button type="button" onClick={() => navigate('/customer/pesanan-baru')} className="flex-1 px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition">
            Kembali
          </button>
          <button type="button" onClick={handleBayar} disabled={loading} className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 transition">
            {loading ? 'Memproses...' : 'Bayar & Konfirmasi'}
          </button>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 text-center w-80">
            <HiOutlineCheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Pembayaran Berhasil!</h2>
            <p className="text-gray-500 mb-4">Pesanan Anda telah kami terima.<br />Status pesanan dapat dilihat di Dashboard.</p>
            <button onClick={() => navigate('/customer')} className="px-4 py-2 bg-green-600 text-white rounded-lg">Selesai</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Pembayaran;