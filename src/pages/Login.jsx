import { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const result = await login(email, password);
    if (result.success) {
      const role = result.user.role;
      if (role === 'admin') navigate('/admin');
      else if (role === 'kasir') navigate('/kasir');
      else navigate('/customer');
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
          <p className="text-slate-300 text-sm mt-1">Login</p>
        </div>
        <div className="p-6">
          {error && <div className="mb-4 p-2 bg-red-100 text-red-600 text-sm text-center">{error}</div>}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input type="email" placeholder="Email" className="w-full px-3 py-2 border border-gray-300 rounded" value={email} onChange={(e) => setEmail(e.target.value)} required />
            <input type="password" placeholder="Password" className="w-full px-3 py-2 border border-gray-300 rounded" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <button type="submit" disabled={loading} className="w-full bg-[#2c3e50] text-white py-2 rounded">{loading ? 'Loading...' : 'Login'}</button>
          </form>
          <p className="text-center text-sm mt-4">Belum punya akun? <Link to="/register" className="text-[#2c3e50]">Daftar</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;