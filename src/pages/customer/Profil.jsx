import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';

const Profil = () => {
  const { user, updateUser, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    nama: user?.nama || '',
    email: user?.email || '',
    noTelp: user?.noTelp || '',
    alamat: user?.alamat || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await api.put(`/customer/${user.id}`, formData);
      updateUser(formData);
      setIsEditing(false);
      alert('Profil berhasil diperbarui!');
    } catch (error) {
      alert('Gagal update profil');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    if (confirm('Yakin ingin logout?')) {
      logout();
      navigate('/login');
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-xl font-semibold mb-6">Profil Saya</h1>
      <div className="bg-white border rounded-lg overflow-hidden">
        <div className="bg-gradient-to-r from-[#2c3e50] to-[#1e2a3a] px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
              <span className="text-2xl font-semibold text-[#2c3e50]">{user?.nama?.charAt(0) || 'U'}</span>
            </div>
            <div>
              <h2 className="text-white font-semibold">{user?.nama}</h2>
              <p className="text-white/70 text-sm">{user?.email}</p>
            </div>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex">
            <div className="w-28 text-sm text-gray-500">Nama</div>
            <div className="flex-1">
              {isEditing ? <input type="text" name="nama" value={formData.nama} onChange={handleChange} className="w-full px-2 py-1 border rounded" /> : <p>{user?.nama}</p>}
            </div>
          </div>
          <div className="flex">
            <div className="w-28 text-sm text-gray-500">Email</div>
            <div className="flex-1">
              {isEditing ? <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-2 py-1 border rounded" /> : <p>{user?.email}</p>}
            </div>
          </div>
          <div className="flex">
            <div className="w-28 text-sm text-gray-500">No Telepon</div>
            <div className="flex-1">
              {isEditing ? <input type="tel" name="noTelp" value={formData.noTelp} onChange={handleChange} className="w-full px-2 py-1 border rounded" /> : <p>{user?.noTelp || '-'}</p>}
            </div>
          </div>
          <div className="flex">
            <div className="w-28 text-sm text-gray-500">Alamat</div>
            <div className="flex-1">
              {isEditing ? <textarea name="alamat" value={formData.alamat} onChange={handleChange} rows="2" className="w-full px-2 py-1 border rounded" /> : <p>{user?.alamat || '-'}</p>}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 bg-gray-50 border-t flex justify-end gap-2">
          {isEditing ? (
            <>
              <button onClick={() => setIsEditing(false)} className="px-4 py-1.5 border rounded">Batal</button>
              <button onClick={handleSave} disabled={loading} className="px-4 py-1.5 bg-[#2c3e50] text-white rounded">Simpan</button>
            </>
          ) : (
            <>
              <button onClick={() => setIsEditing(true)} className="px-4 py-1.5 bg-[#2c3e50] text-white rounded">Edit</button>
              <button onClick={handleLogout} className="px-4 py-1.5 bg-red-500 text-white rounded">Logout</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profil;