import { useState } from 'react';

const FormTambahKasir = ({ onSuccess, onCancel }) => {
  const [formData, setFormData] = useState({
    nama: '',
    email: '',
    noTelp: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nama || !formData.email || !formData.noTelp || !formData.password) {
      alert('Harap isi semua field!');
      return;
    }
    onSuccess(formData);
    setFormData({ nama: '', email: '', noTelp: '', password: '' });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-lg p-5 mb-6">
      <h2 className="text-sm font-semibold text-slate-700 mb-4">Tambah Kasir Baru</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-slate-500 mb-1">Nama Lengkap</label>
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Nomor Telepon</label>
          <input
            type="tel"
            name="noTelp"
            value={formData.noTelp}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div>
          <label className="block text-xs text-slate-500 mb-1">Password</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#4a627a]"
            required
          />
        </div>
        <div className="md:col-span-2 flex gap-2">
          <button
            type="submit"
            className="px-4 py-2 bg-[#4a627a] text-white rounded-lg hover:bg-[#3a4f63] transition"
          >
            Simpan Kasir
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

export default FormTambahKasir;