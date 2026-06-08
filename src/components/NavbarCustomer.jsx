import { NavLink, useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { FaUserCircle } from 'react-icons/fa';

const NavbarCustomer = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-[#2c3e50] sticky top-0 z-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Logo - arahkan ke /customer */}
          <NavLink to="/customer">
            <h1 className="text-xl font-bold text-white">PureWash</h1>
          </NavLink>

          <div className="flex items-center gap-3">
            {/* Dashboard - arahkan ke /customer */}
            <NavLink to="/customer" className={({ isActive }) => `text-white transition ${ isActive ? 'opacity-100 font-semibold' : 'opacity-70 hover:opacity-100'}`}>
              Dashboard
            </NavLink>
            <span className="text-white">|</span>
            <NavLink to="/customer/pesanan-baru" className={({ isActive }) => `text-white transition ${ isActive ? 'opacity-100 font-semibold' : 'opacity-70 hover:opacity-100'}`}>
              Pesanan Baru
            </NavLink>
          </div>

          <NavLink to="/customer/profil">
            <FaUserCircle className="text-white text-3xl hover:opacity-80 transition" />
          </NavLink>
        </div>
      </div>
    </nav>
  );
};

export default NavbarCustomer;