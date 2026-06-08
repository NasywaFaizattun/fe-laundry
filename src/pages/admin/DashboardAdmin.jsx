import { useState, useEffect } from 'react';
import SidebarAdmin from '../../components/SidebarAdmin';
import api from '../../services/api';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const DashboardAdmin = () => {
  const [stats, setStats] = useState({
    totalOrderHariIni: 0,
    pendapatanHariIni: 0,
    orderDiproses: 0,
    orderSelesai: 0,
    chartData: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get('/dashboard/admin');
      setStats(res.data.data);
    } catch (error) {
      console.error('Gagal ambil data dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <SidebarAdmin />
        <div className="flex-1 p-6">Memuat...</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <SidebarAdmin />
      
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-xl font-semibold text-gray-800">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Ringkasan data laundry hari ini</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-400">Total Order Hari Ini</p>
            <p className="text-2xl font-semibold text-gray-800 mt-1">{stats.totalOrderHariIni}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-400">Pendapatan Hari Ini</p>
            <p className="text-xl font-semibold text-gray-800 mt-1">Rp {stats.pendapatanHariIni?.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-400">Order Diproses</p>
            <p className="text-2xl font-semibold text-yellow-600 mt-1">{stats.orderDiproses}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-400">Order Selesai</p>
            <p className="text-2xl font-semibold text-green-600 mt-1">{stats.orderSelesai}</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h2 className="text-sm font-medium text-gray-700 mb-3">Grafik Pendapatan (7 Hari Terakhir)</h2>
          <div className="w-full h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={stats.chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="tanggal" />
                <YAxis tickFormatter={(value) => `Rp${(value / 1000)}k`} />
                <Tooltip formatter={(value) => [`Rp ${value?.toLocaleString()}`, 'Pendapatan']} />
                <Line type="monotone" dataKey="pendapatan" stroke="#2c3e50" strokeWidth={2} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardAdmin;