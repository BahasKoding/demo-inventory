import React from 'react';
import { 
  Building2, 
  Warehouse, 
  Truck, 
  ShoppingBag, 
  AlertTriangle, 
  ArrowRight,
  TrendingUp,
  Inbox,
  User,
  Activity,
  History
} from 'lucide-react';
import { MutationLog, User as UserType } from '../types';

interface DashboardViewProps {
  totalWarehouseStock: number;
  totalFreezerStock: number;
  totalSoldStock: number;
  warningMessage: string;
  onNavigateToTab: (tab: string) => void;
  logs: MutationLog[];
  currentUser: UserType;
  gudang1Toro: number;
  gudang1Mochi: number;
  gudang2Toro: number;
  gudang2Mochi: number;
  freezerAToro: number;
  freezerAMochi: number;
  freezerBToro: number;
  freezerBMochi: number;
}

export default function DashboardView({
  totalWarehouseStock,
  totalFreezerStock,
  totalSoldStock,
  warningMessage,
  onNavigateToTab,
  logs,
  currentUser,
  gudang1Toro,
  gudang1Mochi,
  gudang2Toro,
  gudang2Mochi,
  freezerAToro,
  freezerAMochi,
  freezerBToro,
  freezerBMochi
}: DashboardViewProps) {
  
  // Quick overview of current data
  const dataInventory = [
    { name: 'Aice Toro-Toro (Gudang 1)', qty: gudang1Toro, max: 600, color: 'bg-indigo-500' },
    { name: 'Aice Mochi (Gudang 1)', qty: gudang1Mochi, max: 400, color: 'bg-indigo-400' },
    { name: 'Aice Toro-Toro (Gudang 2)', qty: gudang2Toro, max: 300, color: 'bg-pink-500' },
    { name: 'Aice Mochi (Gudang 2)', qty: gudang2Mochi, max: 200, color: 'bg-pink-400' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-lg border border-gray-200 shadow-sm gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900">
            Halo, {currentUser.name}! 👋
          </h2>
          <p className="text-gray-500 text-xs mt-1 font-sans">
            Selamat datang di Panel Distribusi Es Krim. Anda masuk sebagai{' '}
            <span className="font-semibold text-gray-800">{currentUser.roleName}</span>.
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-150 text-[11px] font-bold uppercase tracking-wider">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
          Sistem Online & Respons Instan 
        </div>
      </div>

      {/* 4 Flat Stat Cards - Clean Minimalism style */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Stok Gudang */}
        <div 
          onClick={() => onNavigateToTab('warehouse')}
          className="cursor-pointer bg-blue-600 text-white p-5 rounded-lg shadow-sm hover:bg-blue-700 transition-all flex flex-col justify-between h-28"
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-blue-100 opacity-90">Total Stok Gudang</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold tracking-tight">{totalWarehouseStock} <small className="text-xs opacity-75 font-normal">Pcs</small></span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-medium text-blue-100">Gudang 1 & 2</span>
          </div>
        </div>

        {/* Card 2: Total Stok di Freezer */}
        <div 
          onClick={() => onNavigateToTab('distribution')}
          className="cursor-pointer bg-amber-500 text-white p-5 rounded-lg shadow-sm hover:bg-amber-600 transition-all flex flex-col justify-between h-28"
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-amber-100 opacity-90">Stok di Freezer</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold tracking-tight">{totalFreezerStock} <small className="text-xs opacity-75 font-normal">Pcs</small></span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-medium text-amber-100">Mitra A & B</span>
          </div>
        </div>

        {/* Card 3: Total Terjual */}
        <div 
          onClick={() => onNavigateToTab('sales')}
          className="cursor-pointer bg-emerald-600 text-white p-5 rounded-lg shadow-sm hover:bg-emerald-700 transition-all flex flex-col justify-between h-28"
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-100 opacity-90">Terjual (Bulan Ini)</span>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold tracking-tight">{totalSoldStock.toLocaleString()} <small className="text-xs opacity-75 font-normal">Pcs</small></span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded font-medium text-emerald-100">Sales</span>
          </div>
        </div>

        {/* Card 4: Peringatan Terkini */}
        <div 
          onClick={() => onNavigateToTab('sales')}
          className="cursor-pointer bg-rose-600 text-white p-5 rounded-lg shadow-sm hover:bg-rose-700 transition-all flex flex-col justify-between h-28"
        >
          <span className="text-[10px] uppercase font-bold tracking-wider text-rose-100 opacity-90">Peringatan Terkini</span>
          <div className="mt-1">
            <p className="text-xs font-semibold leading-snug line-clamp-2">{warningMessage}</p>
          </div>
        </div>
      </div>

      {/* Middle Grid: Live Monitoring Breakdown & Actionable Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Interactive Inventory Indicator Graph */}
        <div className="lg:col-span-7 bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-600" />
                Live Indikator Aliran Stok Gudang
              </h3>
              <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-gray-100 text-gray-650 font-bold border border-gray-200">Respon Realtime</span>
            </div>
            <p className="text-gray-500 text-xs mb-6">
              Distribusi produk Aice di Gudang Pusat (1) dan Gudang Cabang (2).
            </p>

            <div className="space-y-4">
              {dataInventory.map((item, index) => {
                const percentage = Math.min(100, Math.round((item.qty / item.max) * 100));
                return (
                  <div key={index} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-semibold text-gray-700">{item.name}</span>
                      <span className="font-mono text-gray-500">
                        {item.qty} Pcs <span className="text-gray-400">/ {item.max} Max</span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-100 h-2 rounded overflow-hidden border border-gray-200/50">
                      <div 
                        className={`h-full ${item.color.replace('indigo', 'blue')} rounded transition-all duration-500`}
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs text-gray-500 font-medium">
            <span>Metrik Kapasitas Total Terpakai</span>
            <span className="text-blue-600 font-bold">
              {Math.round((totalWarehouseStock / 1500) * 100)}% Terdistribusi
            </span>
          </div>
        </div>

        {/* Right: Freezer Mitra Monitoring Live Status */}
        <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="font-bold text-gray-900 text-base mb-1 flex items-center gap-2">
            <Inbox className="w-4 h-4 text-blue-600" />
            Live Status Freezer Mitra
          </h3>
          <p className="text-gray-500 text-xs mb-5">
            Metrik stok freezer konsinyasi saat ini di lapangan.
          </p>

          <div className="space-y-3">
            {/* Freezer A */}
            <div className="p-4 rounded-lg bg-gray-50/50 border border-gray-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-gray-800">Freezer A - Warung Berkah</h4>
                <p className="text-[10px] text-gray-500 font-mono mt-0.5">Toro: {freezerAToro} Pcs | Mochi: {freezerAMochi} Pcs</p>
              </div>
              <div className="text-right">
                <span className={`text-[10px] px-2.5 py-1 rounded font-bold uppercase tracking-wider inline-block ${
                  (freezerAToro + freezerAMochi) <= 25 
                    ? 'bg-red-50 text-red-650 border border-red-200 animate-pulse' 
                    : 'bg-emerald-50 text-emerald-750 border border-emerald-150'
                }`}>
                  {freezerAToro + freezerAMochi} Pcs Sisa
                </span>
              </div>
            </div>

            {/* Freezer B */}
            <div className="p-4 rounded-lg bg-gray-50/50 border border-gray-200 flex items-center justify-between">
              <div>
                <h4 className="font-bold text-xs text-gray-800">Freezer B - Toko Utama</h4>
                <p className="text-[10px] text-gray-500 font-mono mt-0.5">Toro: {freezerBToro} Pcs | Mochi: {freezerBMochi} Pcs</p>
              </div>
              <div className="text-right">
                <span className={`text-[10px] px-2.5 py-1 rounded font-bold uppercase tracking-wider inline-block ${
                  (freezerBToro + freezerBMochi) <= 25 
                    ? 'bg-red-50 text-red-650 border border-red-200 animate-pulse' 
                    : 'bg-emerald-50 text-emerald-750 border border-emerald-150'
                }`}>
                  {freezerBToro + freezerBMochi} Pcs Sisa
                </span>
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => onNavigateToTab('distribution')}
            className="w-full mt-5 py-2.5 bg-[#111827] text-white rounded text-xs font-semibold hover:bg-gray-800 transition-colors flex items-center justify-center gap-1 px-4 uppercase tracking-wider"
          >
            Distribusi Stok <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Row: Riwayat Mutasi Barang Terakhir */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900 text-base flex items-center gap-2">
            <History className="w-4 h-4 text-blue-600" />
            Riwayat Mutasi Realtime
          </h3>
          <span className="text-xs text-gray-400">Terupdate Instan</span>
        </div>
        
        {logs.length === 0 ? (
          <div className="text-center py-8 text-gray-400 text-sm">
            Belum ada aktivitas mutasi barang. Silakan coba fitur Kirim Barang atau Laporkan Barang Terjual!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-gray-400 uppercase tracking-wider font-semibold text-[10px]">
                  <th className="pb-3 font-semibold">Waktu</th>
                  <th className="pb-3 font-semibold">Jenis Mutasi</th>
                  <th className="pb-3 font-semibold">Deskripsi Aktivitas</th>
                  <th className="pb-3 font-semibold">Petugas Lapangan</th>
                  <th className="pb-3 font-semibold text-right">Jumlah (Pcs)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {logs.slice(0, 5).map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="py-3 font-mono text-gray-500">{log.timestamp}</td>
                    <td className="py-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        log.type === 'distribusi' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                        log.type === 'sales' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                        'bg-gray-50 text-gray-700 border border-gray-200'
                      }`}>
                        {log.type}
                      </span>
                    </td>
                    <td className="py-3 font-medium text-gray-800">{log.message}</td>
                    <td className="py-3 text-gray-600 flex items-center gap-1.5 font-medium">
                      <div className="w-5 h-5 rounded-full bg-gray-100 text-gray-700 flex items-center justify-center text-[10px] border border-gray-200 font-bold">
                        {log.user.charAt(0)}
                      </div>
                      {log.user}
                    </td>
                    <td className="py-3 text-right font-bold text-gray-900">
                      {log.type === 'sales' ? '-' : '+'}{log.quantity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
