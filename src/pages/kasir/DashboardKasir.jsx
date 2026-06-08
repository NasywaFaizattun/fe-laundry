import { useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext';
import api from '../../services/api';
import Tracking from './Tracking';
import OrderOffline from './OrderOffline';

const DashboardKasir = () => {
  const location = useLocation();
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({
    orderOnline: 0,
    orderOffline: 0,
    orderSelesai: 0,
    pendapatanHariIni: 0
  });
  const [target, setTarget] = useState({ pendapatan: 1000000, order: 30 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
    fetchTarget();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/dashboard/kasir');
      setStats(res.data.data);
    } catch (error) {
      console.error('Gagal ambil dashboard kasir:', error);
    }
  };

  const fetchTarget = async () => {
    try {
      const res = await api.get('/target');
      setTarget(res.data.data);
    } catch (error) {
      console.error('Gagal ambil target:', error);
    } finally {
      setLoading(false);
    }
  };

  const isTracking = location.pathname.includes('/tracking');
  const isOffline = location.pathname.includes('/offline');

  if (isTracking) {
    return <Tracking />;
  }

  if (isOffline) {
    return <OrderOffline />;
  }

  const persenPendapatan = Math.min((stats.pendapatanHariIni / target.pendapatan) * 100, 100);
  const persenOrder = Math.min((stats.orderOnline + stats.orderOffline) / target.order * 100, 100);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-6 py-6">Memuat...</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Halo, {user?.nama || 'Kasir'}!</h1>
        <p className="text-gray-500 mt-1">Kelola pesanan online dan offline</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Target Pendapatan</p>
          <p className="text-lg font-semibold mt-1">Rp {stats.pendapatanHariIni?.toLocaleString()} / Rp {target.pendapatan?.toLocaleString()}</p>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div className="bg-green-500 h-2 rounded-full" style={{ width: `${persenPendapatan}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">{persenPendapatan.toFixed(0)}% tercapai</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Target Order</p>
          <p className="text-lg font-semibold mt-1">{stats.orderOnline + stats.orderOffline} / {target.order} order</p>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${persenOrder}%` }} />
          </div>
          <p className="text-xs text-gray-400 mt-1">{persenOrder.toFixed(0)}% tercapai</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Order Online</p>
          <p className="text-2xl font-bold text-gray-800">{stats.orderOnline}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Order Offline</p>
          <p className="text-2xl font-bold text-gray-800">{stats.orderOffline}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Selesai</p>
          <p className="text-2xl font-bold text-green-600">{stats.orderSelesai}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <p className="text-sm text-gray-500">Pendapatan</p>
          <p className="text-lg font-bold text-gray-800">Rp {stats.pendapatanHariIni?.toLocaleString()}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Tips Kasir</h2>
        <div className="space-y-3">
          <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">1. Prioritaskan order yang sudah menunggu paling lama</div>
          <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">2. Update status secara konsisten agar customer tidak menunggu</div>
          <div className="p-3 bg-gray-50 rounded-lg text-sm text-gray-600">3. Cek detail pesanan sebelum menyimpan perubahan</div>
        </div>
      </div>
    </div>
  );
};

export default DashboardKasir;