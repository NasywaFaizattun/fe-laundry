import { useState, useEffect } from 'react';
import api from '../../services/api';

const Tracking = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await api.get('/order/all');
      setOrders(res.data.data);
    } catch (error) {
      console.error('Gagal ambil order:', error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId, newStatus) => {
    try {
      await api.put(`/order/${orderId}/status`, { status: newStatus });
      alert('Status berhasil diupdate');
      fetchOrders();
    } catch (error) {
      alert('Gagal update status');
    }
  };

  const getStatusOptions = (orderType) => {
    if (orderType === 'offline') return ['pending', 'proses', 'selesai'];
    return ['pending', 'proses', 'antar', 'selesai'];
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: 'Pending', proses: 'Proses', antar: 'Di Antar', selesai: 'Selesai'
    };
    return labels[status] || status;
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'text-red-600', proses: 'text-yellow-600', antar: 'text-yellow-600', selesai: 'text-green-600'
    };
    return colors[status] || 'text-gray-400';
  };

  if (loading) return <div className="text-center py-10">Memuat data...</div>;
  if (orders.length === 0) return <div className="text-center py-10 text-gray-400">Belum ada order</div>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold text-gray-800">Tracking Order</h1>
        <button
          onClick={() => window.location.href = '/kasir/offline'}
          className="px-4 py-2 bg-[#2c3e50] text-white rounded-lg hover:bg-[#2c3e50] text-sm"
        >
          + Order Offline
        </button>
      </div>

      <div className="space-y-4">
        {orders.map((order) => {
          const isOffline = order.orderType === 'offline';
          const statusOptions = getStatusOptions(order.orderType);
          const currentIdx = statusOptions.indexOf(order.status);
          
          return (
            <div key={order.id} className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-gray-500">{order.orderCode}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${isOffline ? 'bg-purple-100 text-purple-600' : 'bg-blue-100 text-blue-600'}`}>
                      {isOffline ? 'Offline' : 'Online'}
                    </span>
                  </div>
                  <select
                    value={order.status}
                    onChange={(e) => updateStatus(order.id, e.target.value)}
                    className={`px-2 py-1 text-xs border border-gray-300 rounded focus:outline-none focus:border-[#2c3e50] ${getStatusColor(order.status)}`}
                  >
                    {statusOptions.map(status => (
                      <option key={status} value={status}>{getStatusLabel(status)}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="p-4">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-400">Nama Customer</p>
                    <p className="text-sm font-medium text-gray-800">{order.customer?.nama}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Jenis Layanan</p>
                    <p className="text-sm font-medium text-gray-800">{order.Layanan?.nama}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Berat</p>
                    <p className="text-sm font-medium text-gray-800">{order.beratKg || 1} kg</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400">Total Harga</p>
                    <p className="text-sm font-semibold text-gray-800">Rp {order.totalHarga?.toLocaleString()}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-gray-400">Alamat</p>
                    <p className="text-sm text-gray-600">{order.customer?.alamat || '-'}</p>
                  </div>
                  {order.catatan && (
                    <div className="col-span-2">
                      <p className="text-xs text-gray-400">Catatan</p>
                      <p className="text-sm text-gray-500 italic">{order.catatan}</p>
                    </div>
                  )}
                </div>

                <div className="relative flex items-start justify-between mt-4 pt-2">
                  <div className="absolute bg-gray-200" style={{ top: '9px', left: '9px', right: '9px', height: '2px' }} />
                  <div
                    className="absolute bg-[#2c3e50] transition-all duration-500"
                    style={{
                      top: '9px',
                      left: '9px',
                      height: '2px',
                      width: currentIdx === 0 ? '0%' : `calc(${(currentIdx / (statusOptions.length - 1)) * 100}% - 18px)`,
                    }}
                  />
                  {statusOptions.map((status, idx) => {
                    const done = idx <= currentIdx;
                    return (
                      <div key={status} className="relative z-10 flex flex-col items-center gap-1">
                        <div
                          className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                            done ? 'bg-[#2c3e50] border-[#2c3e50]' : 'bg-white border-gray-300'
                          }`}
                        >
                          {done && (
                            <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                        <span className={`text-xs ${done ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
                          {getStatusLabel(status)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Tracking;