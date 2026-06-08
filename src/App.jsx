import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

import Login from './pages/Login';
import Register from './pages/Register';
import DashboardAdmin from './pages/admin/DashboardAdmin';
import KelolaKasir from './pages/admin/KelolaKasir';
import KelolaCustomer from './pages/admin/KelolaCustomer';
import KelolaLayanan from './pages/admin/KelolaLayanan';
import Laporan from './pages/admin/Laporan';
import Target from './pages/admin/Target';
import DashboardKasir from './pages/kasir/DashboardKasir';
import Tracking from './pages/kasir/Tracking';
import OrderOffline from './pages/kasir/OrderOffline';
import DashboardCustomer from './pages/customer/DashboardCustomer';
import PesananBaru from './pages/customer/PesananBaru';
import Pembayaran from './pages/customer/Pembayaran';
import Profil from './pages/customer/Profil';
import NavbarCustomer from './components/NavbarCustomer';
import NavbarKasir from './components/NavbarKasir';
import SidebarAdmin from './components/SidebarAdmin';

const CustomerLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-100">
    <NavbarCustomer />
    <div className="max-w-7xl mx-auto px-4 py-6">{children}</div>
  </div>
);

const KasirLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-100">
    <NavbarKasir />
    <div className="max-w-7xl mx-auto px-4 py-6">{children}</div>
  </div>
);

const AdminLayout = ({ children }) => (
  <div className="min-h-screen bg-gray-100 flex">
    <SidebarAdmin />
    <div className="flex-1 ml-64 p-6">{children}</div>
  </div>
);

function App() {
  const { user } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="/admin" element={user?.role === 'admin' ? <AdminLayout><DashboardAdmin /></AdminLayout> : <Navigate to="/" />} />
        <Route path="/admin/kasir" element={user?.role === 'admin' ? <AdminLayout><KelolaKasir /></AdminLayout> : <Navigate to="/" />} />
        <Route path="/admin/customer" element={user?.role === 'admin' ? <AdminLayout><KelolaCustomer /></AdminLayout> : <Navigate to="/" />} />
        <Route path="/admin/layanan" element={user?.role === 'admin' ? <AdminLayout><KelolaLayanan /></AdminLayout> : <Navigate to="/" />} />
        <Route path="/admin/laporan" element={user?.role === 'admin' ? <AdminLayout><Laporan /></AdminLayout> : <Navigate to="/" />} />
        <Route path="/admin/target" element={user?.role === 'admin' ? <AdminLayout><Target /></AdminLayout> : <Navigate to="/" />} />

        <Route path="/kasir" element={user?.role === 'kasir' ? <KasirLayout><DashboardKasir /></KasirLayout> : <Navigate to="/" />} />
        <Route path="/kasir/tracking" element={user?.role === 'kasir' ? <KasirLayout><Tracking /></KasirLayout> : <Navigate to="/" />} />
        <Route path="/kasir/offline" element={user?.role === 'kasir' ? <KasirLayout><OrderOffline /></KasirLayout> : <Navigate to="/" />} />

        <Route path="/customer" element={user?.role === 'customer' ? <CustomerLayout><DashboardCustomer /></CustomerLayout> : <Navigate to="/" />} />
        <Route path="/customer/pesanan-baru" element={user?.role === 'customer' ? <CustomerLayout><PesananBaru /></CustomerLayout> : <Navigate to="/" />} />
        <Route path="/customer/pembayaran" element={user?.role === 'customer' ? <CustomerLayout><Pembayaran /></CustomerLayout> : <Navigate to="/" />} />
        <Route path="/customer/profil" element={user?.role === 'customer' ? <CustomerLayout><Profil /></CustomerLayout> : <Navigate to="/" />} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;