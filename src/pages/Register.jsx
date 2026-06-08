import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [noTelp, setNoTelp] = useState('');
  const [alamat, setAlamat] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) {
      setError('Password tidak cocok');
      return;
    }
    setLoading(true);
    const result = await register({ nama, email, noTelp, alamat, password });
    if (result.success) {
      alert('Registrasi berhasil');
      navigate('/login');
    } else {
      setError(result.message);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md">
        <div className="bg-[#2c3e50] p-6 text-center">
          <h1 className="text-xl font-bold text-white">PureWash</h1>
          <p className="text-slate-300 text-sm mt-1">Daftar Akun Customer</p>
        </div>
        <div className="p-6">
          {error && <div className="mb-4 p-2 bg-red-100 text-red-600 text-sm text-center">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="text" placeholder="Nama" className="w-full px-3 py-2 border border-gray-300 rounded" value={nama} onChange={(e) => setNama(e.target.value)} required />
            <input type="email" placeholder="Email" className="w-full px-3 py-2 border border-gray-300 rounded" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="tel" placeholder="No Telepon" className="w-full px-3 py-2 border border-gray-300 rounded" value={noTelp} onChange={(e) => setNoTelp(e.target.value)} required />
            <textarea placeholder="Alamat" rows="2" className="w-full px-3 py-2 border border-gray-300 rounded" value={alamat} onChange={(e) => setAlamat(e.target.value)} required />
            <input type="password" placeholder="Password" className="w-full px-3 py-2 border border-gray-300 rounded" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <input type="password" placeholder="Konfirmasi Password" className="w-full px-3 py-2 border border-gray-300 rounded" value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
            <button type="submit" disabled={loading} className="w-full bg-[#2c3e50] text-white py-2 rounded">{loading ? 'Loading...' : 'Daftar'}</button>
          </form>
          <p className="text-center text-sm mt-4">Sudah punya akun? <Link to="/login" className="text-[#2c3e50]">Login</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;