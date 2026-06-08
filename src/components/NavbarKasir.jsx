import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const NavbarKasir = ({ activeTab }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-[#2c3e50] sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          <div className="flex items-center gap-3">
            <h1 className="text-xl font-bold text-white">PureWash</h1>
            <span className="text-xs bg-white/20 text-white px-2 py-1 rounded-full">
              Kasir: {user?.nama}
            </span>
          </div>

          <div className="flex items-center gap-4">

            <button
              onClick={() => navigate('/kasir')}
              className={`text-sm font-medium transition-colors ${
                activeTab === 'dashboard'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Dashboard
            </button>

            <span className="text-white/30">|</span>

            <button
              onClick={() => navigate('/kasir/online')}
              className={`text-sm font-medium transition-colors ${
                activeTab === 'tracking'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Tracking
            </button>

            <span className="text-white/30">|</span>

            <button
              onClick={() => navigate('/kasir/offline')}
              className={`text-sm font-medium transition-colors ${
                activeTab === 'offline'
                  ? 'text-white font-semibold'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Offline
            </button>
          </div>

          <button
            onClick={handleLogout}
            className="px-4 py-1.5 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors font-medium"
          >
            Logout
          </button>

        </div>
      </div>
    </nav>
  );
};

export default NavbarKasir;