import React, { useState } from 'react';
import { 
  ClipboardList, 
  Smartphone, 
  Monitor, 
  Send, 
  AlertCircle, 
  HelpCircle,
  TrendingUp,
  Award,
  Clock,
  Sparkles
} from 'lucide-react';
import { User, Freezer } from '../types';

interface SalesViewProps {
  currentUser: User;
  freezerAToro: number;
  freezerAMochi: number;
  freezerBToro: number;
  freezerBMochi: number;
  onReportSales: (
    freezerId: string, 
    qtyToro: number, 
    qtyMochi: number
  ) => { success: boolean; message: string };
  totalSoldStock: number;
}

export default function SalesView({
  currentUser,
  freezerAToro,
  freezerAMochi,
  freezerBToro,
  freezerBMochi,
  onReportSales,
  totalSoldStock
}: SalesViewProps) {
  
  const [reportA_Toro, setReportA_Toro] = useState<number>(30);
  const [reportA_Mochi, setReportA_Mochi] = useState<number>(0);
  const [reportB_Toro, setReportB_Toro] = useState<number>(0);
  const [reportB_Mochi, setReportB_Mochi] = useState<number>(0);
  
  const [showResponsiveMode, setShowResponsiveMode] = useState(true);
  const [salesError, setSalesError] = useState('');
  const [salesSuccess, setSalesSuccess] = useState('');

  const handleReport = (freezerId: string, toroReport: number, mochiReport: number) => {
    setSalesError('');
    setSalesSuccess('');

    const targetToro = freezerId === 'freezerA' ? freezerAToro : freezerBToro;
    const targetMochi = freezerId === 'freezerA' ? freezerAMochi : freezerBMochi;

    if (toroReport <= 0 && mochiReport <= 0) {
      setSalesError('Masukkan jumlah laku minimal 1 pcs untuk salah satu produk.');
      return;
    }

    if (toroReport > targetToro) {
      setSalesError(`Jumlah laporkan Toro (${toroReport}) melebihi sisa stok freezer (${targetToro}).`);
      return;
    }

    if (mochiReport > targetMochi) {
      setSalesError(`Jumlah laporkan Mochi (${mochiReport}) melebihi sisa stok freezer (${targetMochi}).`);
      return;
    }

    const res = onReportSales(freezerId, toroReport, mochiReport);
    if (res.success) {
      setSalesSuccess(res.message);
      // Reset input fields
      if (freezerId === 'freezerA') {
        setReportA_Toro(0);
        setReportA_Mochi(0);
      } else {
        setReportB_Toro(0);
        setReportB_Mochi(0);
      }
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-blue-600" />
            Laporan Lapangan (Penjualan Es Krim di Freezer)
          </h2>
          <p className="text-gray-500 text-xs mt-1">
            Modul entry data barang laku bagi petugas sales lapangan untuk memperbarui sisa es krim di dalam freezer toko secara instan.
          </p>
        </div>
        
        {/* Responsive Device Mode Toggler */}
        <div className="bg-white shadow-sm border border-gray-200 rounded p-1 flex items-center gap-1">
          <button
            onClick={() => setShowResponsiveMode(true)}
            className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              showResponsiveMode ? 'bg-[#111827] text-white' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" /> Simulasi HP Sales
          </button>
          <button
            onClick={() => setShowResponsiveMode(false)}
            className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
              !showResponsiveMode ? 'bg-[#111827] text-white' : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Monitor className="w-3.5 h-3.5" /> Layar Penuh
          </button>
        </div>
      </div>

      {salesError && (
        <div className="p-3.5 bg-red-50 text-red-750 border border-red-200 rounded text-xs font-semibold flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 text-red-650" />
          <span>{salesError}</span>
        </div>
      )}

      {salesSuccess && (
        <div className="p-3.5 bg-emerald-50 text-emerald-750 border border-emerald-200 rounded text-xs font-semibold flex items-center gap-2.5">
          <Award className="w-4 h-4 shrink-0 font-bold" />
          <span>{salesSuccess}</span>
        </div>
      )}

      {/* Main Simulation Area */}
      <div className={`grid grid-cols-1 ${showResponsiveMode ? 'lg:grid-cols-12' : ''} gap-6`}>
        
        {/* SMARTPHONE DEVICE WRAPPER FRAME (Only if showResponsiveMode is enabled) */}
        {showResponsiveMode && (
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-80 h-[560px] bg-gray-900 rounded-[32px] shadow-2xl border-[8px] border-gray-950 overflow-hidden flex flex-col">
              {/* Notch */}
              <div className="absolute top-0 inset-x-0 h-4 bg-gray-950 rounded-b-xl flex justify-center items-center z-20">
                <div className="w-16 h-2 rounded-full" />
              </div>
              
              {/* Header Status Bar mock */}
              <div className="pt-5 px-6 pb-2 bg-gray-50 flex justify-between items-center text-[10px] text-gray-500 font-bold z-10 border-b border-gray-200 shrink-0">
                <span>09:41</span>
                <div className="flex items-center gap-1">
                  <span>📶 5G</span>
                  <span>🔋 99%</span>
                </div>
              </div>

              {/* Mobile View Screen viewport scrollable */}
              <div className="flex-1 bg-gray-50 overflow-y-auto p-4 space-y-4">
                
                {/* Sales profile mock info */}
                <div className="bg-[#111827] text-white p-3 rounded flex items-center gap-2.5 shadow-sm border border-gray-850">
                  <div className="w-8 h-8 rounded bg-gray-800 border border-blue-400 overflow-hidden shrink-0 flex items-center justify-center font-bold text-xs">
                    ST
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] text-gray-400 font-semibold uppercase tracking-wider">Petugas Sales Lapangan</p>
                    <h4 className="font-bold text-xs truncate">Siti Lapangan (Aktif)</h4>
                  </div>
                </div>

                {/* Simulated Freezer List on Phone */}
                <div className="space-y-3.5">
                  <h3 className="text-gray-950 text-xs font-bold tracking-wider uppercase">Daftar Freezer Toko</h3>

                  {/* FREEZER A PORTABLE DISPLAY */}
                  <div className="bg-white p-3.5 rounded border border-gray-200 shadow-xs space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs text-gray-900 truncate">Freezer A - Warung Berkah</h4>
                      <span className="text-[9px] bg-gray-100 text-gray-750 px-1.5 py-0.5 rounded font-bold border border-gray-200 uppercase tracking-wider">Mitra A</span>
                    </div>

                    {/* Stock listing */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                      <div className="bg-gray-50 p-2 rounded border border-gray-150 text-center">
                        <span className="text-[9px] text-gray-500 block font-sans">Toro Stik</span>
                        <span className="font-bold text-gray-800">{freezerAToro} Pcs Sisa</span>
                      </div>
                      <div className="bg-gray-50 p-2 rounded border border-gray-150 text-center">
                        <span className="text-[9px] text-gray-550 block font-sans">Mochi Ice</span>
                        <span className="font-bold text-gray-800">{freezerAMochi} Pcs Sisa</span>
                      </div>
                    </div>

                    {/* Compact Input Form for mobile recording */}
                    <div className="border-t border-gray-200 pt-3 space-y-2">
                      <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-wide">
                        PENCATATAN BARANG LAKU:
                      </label>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-500 w-16 truncate">Toro-Toro:</span>
                          <input
                            type="number"
                            min="0"
                            value={reportA_Toro}
                            onChange={(e) => setReportA_Toro(Math.max(0, parseInt(e.target.value) || 0))}
                            className="bg-gray-50 border border-gray-200 rounded py-1 px-2 text-xs text-gray-800 font-bold w-16 text-center"
                          />
                          <span className="text-[10px] text-gray-400">pcs laku</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-500 w-16 truncate">Aice Mochi:</span>
                          <input
                            type="number"
                            min="0"
                            value={reportA_Mochi}
                            onChange={(e) => setReportA_Mochi(Math.max(0, parseInt(e.target.value) || 0))}
                            className="bg-gray-50 border border-gray-200 rounded py-1 px-2 text-xs text-gray-800 font-bold w-16 text-center"
                          />
                          <span className="text-[10px] text-gray-400">pcs laku</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleReport('freezerA', reportA_Toro, reportA_Mochi)}
                        className="w-full mt-2 py-2 bg-[#111827] hover:bg-gray-800 text-white text-xs font-bold rounded uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" /> Laporkan Penjualan
                      </button>
                    </div>
                  </div>

                  {/* FREEZER B PORTABLE DISPLAY */}
                  <div className="bg-white p-3.5 rounded border border-gray-200 shadow-xs space-y-3">
                    <div className="flex justify-between items-center">
                      <h4 className="font-bold text-xs text-gray-950 truncate">Freezer B - Toko Utama</h4>
                      <span className="text-[9px] bg-gray-100 text-gray-750 px-1.5 py-0.5 rounded font-bold border border-gray-200 uppercase tracking-wider">Mitra B</span>
                    </div>

                    {/* Stock listing */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                      <div className="bg-gray-50 p-2 rounded border border-gray-150 text-center">
                        <span className="text-[9px] text-gray-500 block font-sans">Toro Stik</span>
                        <span className="font-bold text-gray-800">{freezerBToro} Pcs Sisa</span>
                      </div>
                      <div className="bg-gray-50 p-2 rounded border border-gray-150 text-center">
                        <span className="text-[9px] text-gray-550 block font-sans">Mochi Ice</span>
                        <span className="font-bold text-gray-800">{freezerBMochi} Pcs Sisa</span>
                      </div>
                    </div>

                    {/* Compact Input Form */}
                    <div className="border-t border-gray-200 pt-3 space-y-2">
                      <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-wide">
                        PENCATATAN BARANG LAKU:
                      </label>
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-500 w-16 truncate">Toro-Toro:</span>
                          <input
                            type="number"
                            min="0"
                            value={reportB_Toro}
                            onChange={(e) => setReportB_Toro(Math.max(0, parseInt(e.target.value) || 0))}
                            className="bg-gray-50 border border-gray-200 rounded py-1 px-2 text-xs text-gray-800 font-bold w-16 text-center"
                          />
                          <span className="text-[10px] text-gray-400">pcs laku</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] text-gray-500 w-16 truncate">Aice Mochi:</span>
                          <input
                            type="number"
                            min="0"
                            value={reportB_Mochi}
                            onChange={(e) => setReportB_Mochi(Math.max(0, parseInt(e.target.value) || 0))}
                            className="bg-gray-50 border border-gray-200 rounded py-1 px-2 text-xs text-gray-800 font-bold w-16 text-center"
                          />
                          <span className="text-[10px] text-gray-400">pcs laku</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleReport('freezerB', reportB_Toro, reportB_Mochi)}
                        className="w-full mt-2 py-2 bg-[#111827] hover:bg-gray-800 text-white text-xs font-bold rounded uppercase tracking-wider transition-all flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" /> Laporkan Penjualan
                      </button>
                    </div>
                  </div>

                </div>

              </div>
              
              {/* iOS Home Bar Mock */}
              <div className="h-4 bg-gray-950 flex justify-center items-center shrink-0">
                <div className="w-20 h-1 bg-gray-800 rounded-full" />
              </div>
            </div>
          </div>
        )}

        {/* Column 2: Standard desktop tables alongside information */}
        <div className={`${showResponsiveMode ? 'lg:col-span-12' : 'w-full'} space-y-6 ${showResponsiveMode ? 'mt-6 lg:mt-0 lg:col-span-7' : ''}`}>
          
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 text-sm mb-2">
              Mengapa Sistem Laporan Mobile Ini Penting untuk Owner?
            </h3>
            <p className="text-gray-500 text-xs leading-relaxed mb-4">
              Sebelum ada aplikasi digital ini, sales lapangan harus mencatat secara manual menggunakan kertas nota, rentan hilang, kotor, dan sangat lambat dilaporkan ke pusat.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded border border-gray-200 bg-gray-50 text-xs">
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-1 uppercase tracking-wider text-[10px]">
                  ⏱️ Sebelum Digitalisasi (Kertas)
                </h4>
                <p className="text-gray-600 leading-relaxed font-normal">
                  Stok laku baru diketahui owner setelah sales pulang ke kantor di sore hari. Rekonsiliasi kas lambat.
                </p>
              </div>

              <div className="p-4 rounded border border-blue-200 bg-blue-50/50 text-xs">
                <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-1 uppercase tracking-wider text-[10px]">
                  ⚡ Setelah Digitalisasi (Laporan Instan)
                </h4>
                <p className="text-blue-800 leading-relaxed font-normal">
                  Data entry sales memotong stok freezer & menambah metrik terjual seketika. Owner memantau omzet detik demi detik secara instan!
                </p>
              </div>
            </div>
          </div>

          {/* Dynamic state check table */}
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider mb-3">
              Informasi Sisa Gudang vs Sisa Freezer Lapangan
            </h3>
            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-400 font-semibold text-[10px] uppercase">
                    <th className="pb-3">Posisi Stok</th>
                    <th className="pb-3 text-center">Kapasitas</th>
                    <th className="pb-3 text-right">Aice Toro-Toro</th>
                    <th className="pb-3 text-right">Aice Mochi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-150">
                  <tr>
                    <td className="py-2.5 font-bold text-gray-800">Freezer A - Warung Berkah</td>
                    <td className="py-2.5 text-center text-gray-500">Maksimal 100 Pcs</td>
                    <td className="py-2.5 text-right font-mono font-bold text-gray-900">{freezerAToro} Pcs</td>
                    <td className="py-2.5 text-right font-mono font-bold text-gray-900">{freezerAMochi} Pcs</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 font-bold text-gray-800">Freezer B - Toko Utama</td>
                    <td className="py-2.5 text-center text-gray-500">Maksimal 100 Pcs</td>
                    <td className="py-2.5 text-right font-mono font-bold text-gray-900">{freezerBToro} Pcs</td>
                    <td className="py-2.5 text-right font-mono font-bold text-gray-900">{freezerBMochi} Pcs</td>
                  </tr>
                  <tr className="bg-gray-50 font-bold border-t border-gray-200">
                    <td className="py-3 px-3 text-gray-900">Total Akumulasi Terjual Bulan Ini</td>
                    <td className="py-3 text-center text-gray-500">-</td>
                    <td colSpan={2} className="py-3 pr-3 text-right text-blue-600 text-xs font-mono uppercase tracking-wider">+ {totalSoldStock} Pcs Terjual</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
