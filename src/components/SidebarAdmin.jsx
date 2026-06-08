import { NavLink, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const SidebarAdmin = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    if (confirm('Yakin ingin logout?')) {
      logout();
      navigate('/login');
    }
  };

  const menuItems = [
    { path: '/admin', name: 'Dashboard' },
    { path: '/admin/kasir', name: 'Data Kasir' },
    { path: '/admin/customer', name: 'Data Customer' },
    { path: '/admin/layanan', name: 'Layanan Laundry' },
    { path: '/admin/laporan', name: 'Laporan' },
    { path: '/admin/target', name: 'Target' },
  ];

  return (
    <aside className="w-64 fixed left-0 top-0 h-screen bg-[#4a627a] text-white flex flex-col">
      <div className="px-5 py-5 border-b border-white/10">
        <h1 className="text-xl font-semibold">PureWash</h1>
      </div>

      <div className="px-5 py-4 border-b border-white/10">
        <p className="text-sm font-medium">{user?.nama || 'Administrator'}</p>
      </div>

      <nav className="flex-1 py-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/admin'}
            className={({ isActive }) =>
              `block px-5 py-2.5 text-sm transition-colors ${
                isActive
                  ? 'bg-white/10 text-white font-medium border-r-2 border-white'
                  : 'text-white/60 hover:text-white hover:bg-white/5'
              }`
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          className="w-full px-5 py-2.5 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
        >
          Logout
        </button>
      </div>
    </aside>
  );
};

export default SidebarAdmin;