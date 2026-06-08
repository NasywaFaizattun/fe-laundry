import { useState, useEffect } from 'react';
import SidebarAdmin from '../../components/SidebarAdmin';
import api from '../../services/api';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const Laporan = () => {
  const [periode, setPeriode] = useState('harian');
  const [data, setData] = useState([]);
  const [totalPendapatan, setTotalPendapatan] = useState(0);
  const [totalOrder, setTotalOrder] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLaporan();
  }, [periode]);

  const fetchLaporan = async () => {
    try {
      const res = await api.get(`/laporan/pendapatan?periode=${periode}`);
      setData(res.data.data.chartData);
      setTotalPendapatan(res.data.data.totalPendapatan);
      setTotalOrder(res.data.data.totalOrder);
    } catch (error) {
      console.error('Gagal ambil laporan:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExportExcel = () => {
    const exportData = data.map((item) => ({
      [periode === 'harian' ? 'Tanggal' : periode === 'mingguan' ? 'Minggu' : 'Bulan']: item.tanggal,
      'Pendapatan': item.pendapatan,
      'Jumlah Order': item.order,
    }));
    
    exportData.push({
      [periode === 'harian' ? 'Tanggal' : periode === 'mingguan' ? 'Minggu' : 'Bulan']: 'TOTAL',
      'Pendapatan': totalPendapatan,
      'Jumlah Order': totalOrder,
    });

    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, `Laporan_${periode}`);
    XLSX.writeFile(wb, `laporan_${periode}_${new Date().toISOString().split('T')[0]}.xlsx`);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    const periodeText = periode === 'harian' ? 'Harian' : periode === 'mingguan' ? 'Mingguan' : 'Bulanan';
    
    doc.setFontSize(16);
    doc.text(`Laporan Pendapatan ${periodeText}`, 14, 20);
    doc.setFontSize(10);
    doc.text(`Tanggal: ${new Date().toLocaleDateString('id-ID')}`, 14, 30);
    doc.text(`Total Pendapatan: Rp ${totalPendapatan.toLocaleString()}`, 14, 38);
    doc.text(`Total Order: ${totalOrder} order`, 14, 46);
    
    const tableData = data.map((item) => [
      item.tanggal,
      `Rp ${item.pendapatan.toLocaleString()}`,
      `${item.order} order`
    ]);
    tableData.push(['TOTAL', `Rp ${totalPendapatan.toLocaleString()}`, `${totalOrder} order`]);
    
    autoTable(doc, {
      head: [[periode === 'harian' ? 'Tanggal' : periode === 'mingguan' ? 'Minggu' : 'Bulan', 'Pendapatan', 'Jumlah Order']],
      body: tableData,
      startY: 55,
      theme: 'striped',
      headStyles: { fillColor: [44, 62, 80], textColor: [255, 255, 255] },
      styles: { fontSize: 10 },
    });
    
    doc.save(`laporan_${periode}_${new Date().toISOString().split('T')[0]}.pdf`);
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
        <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-xl font-semibold text-gray-800">Laporan</h1>
            <p className="text-sm text-gray-500 mt-0.5">Laporan pendapatan dan transaksi</p>
          </div>
          <div className="flex gap-2">
            <button onClick={handleExportExcel} className="px-4 py-2 bg-[#4682B4] text-white rounded-lg text-sm hover:bg-[#4682B4] transition">
              Export Excel
            </button>
            <button onClick={handleExportPDF} className="px-4 py-2 bg-[#4a627a] text-white rounded-lg text-sm hover:bg-[#4a627a] transition">
              Export PDF
            </button>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4 mb-6">
          <div className="flex gap-2">
            <button onClick={() => setPeriode('harian')} className={`px-4 py-2 text-sm rounded-lg ${periode === 'harian' ? 'bg-[#2c3e50] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              Harian
            </button>
            <button onClick={() => setPeriode('mingguan')} className={`px-4 py-2 text-sm rounded-lg ${periode === 'mingguan' ? 'bg-[#2c3e50] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              Mingguan
            </button>
            <button onClick={() => setPeriode('bulanan')} className={`px-4 py-2 text-sm rounded-lg ${periode === 'bulanan' ? 'bg-[#2c3e50] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
              Bulanan
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-400">Total Pendapatan</p>
            <p className="text-xl font-semibold text-gray-800 mt-1">Rp {totalPendapatan.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <p className="text-xs text-gray-400">Total Order</p>
            <p className="text-2xl font-semibold text-gray-800 mt-1">{totalOrder} order</p>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">
                  {periode === 'harian' ? 'Tanggal' : periode === 'mingguan' ? 'Minggu' : 'Bulan'}
                </th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Pendapatan</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-gray-500">Jumlah Order</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, idx) => (
                <tr key={idx} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3 text-gray-700">{item.tanggal}</td>
                  <td className="px-4 py-3 text-gray-600">Rp {item.pendapatan?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-gray-500">{item.order} order</td>
                </tr>
              ))}
              <tr className="bg-gray-50 font-medium">
                <td className="px-4 py-3 text-gray-700">Total</td>
                <td className="px-4 py-3 text-gray-700">Rp {totalPendapatan.toLocaleString()}</td>
                <td className="px-4 py-3 text-gray-700">{totalOrder} order</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Laporan;