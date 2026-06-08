import { useState, useEffect } from 'react';

const FormTambahLayanan = ({ initialData, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    nama: '',
    harga: '',
    estimasi: '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nama: initialData.nama,
        harga: initialData.harga.toString(),
        estimasi: initialData.estimasi,
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.harga || !formData.estimasi) {
      alert('Harap isi semua field!');
      return;
    }
    onSuccess(formData);
    if (!initialData) {
      setFormData({ nama: '', harga: '', estimasi: '' });
    }
  };

  const isEditing = !!initialData;

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 mb-6">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">
        {isEditing ? 'Edit Layanan' : 'Tambah Layanan Baru'}
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Nama Layanan</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Contoh: Cuci Kering"
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Harga (Rp)</label>
          <input
            type="number"
            name="harga"
            value={formData.harga}
            onChange={handleChange}
            placeholder="5000"
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Estimasi</label>
          <input
            type="text"
            name="estimasi"
            value={formData.estimasi}
            onChange={handleChange}
            placeholder="Contoh: 2-3 hari"
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div className="md:col-span-3 flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-[#4a627a] text-white rounded-lg hover:bg-[#3a4f63] transition"
          >
            {isEditing ? 'Update Layanan' : 'Simpan Layanan'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 border border-slate-300 text-slate-600 rounded-lg hover:bg-slate-50 transition"
          >
            Batal
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormTambahLayanan;