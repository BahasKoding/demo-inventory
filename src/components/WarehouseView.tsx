import React from 'react';
import { 
  Lock, 
  Warehouse, 
  CheckCircle, 
  Info,
  Package,
  Layers,
  ShieldAlert
} from 'lucide-react';
import { User, UserRole } from '../types';

interface WarehouseViewProps {
  currentUser: User;
  gudang1Toro: number;
  gudang1Mochi: number;
  gudang2Toro: number;
  gudang2Mochi: number;
  onSetGudang1Stock: (toro: number, mochi: number) => void;
  onSetGudang2Stock: (toro: number, mochi: number) => void;
}

export default function WarehouseView({
  currentUser,
  gudang1Toro,
  gudang1Mochi,
  gudang2Toro,
  gudang2Mochi,
  onSetGudang1Stock,
  onSetGudang2Stock
}: WarehouseViewProps) {
  
  // Checking accessibility of warehouses for the current logged-in simulated user
  const canAccessGudang1 = currentUser.role === 'marcell' || currentUser.role === 'budi';
  const canAccessGudang2 = currentUser.role === 'marcell' || currentUser.role === 'andi';

  return (
    <div className="space-y-6">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
        <h2 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
          <Warehouse className="w-5 h-5 text-blue-600" />
          Manajemen Multi-Gudang (Stok Inventory Realtime)
        </h2>
        <p className="text-gray-500 text-xs mt-1">
          Halaman ini mensimulasikan sistem multi-gudang modern. Memiliki pembagian hak akses terintegrasi untuk mencegah manipulasi data stok.
        </p>
      </div>

      {/* Row Grid with two Columns Side by Side */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* COLUMN 1: GUDANG 1 (Gudang Pusat) */}
        <div className={`bg-white rounded-lg border p-6 transition-all relative ${
          canAccessGudang1 
            ? 'border-gray-200 shadow-sm opacity-100' 
            : 'border-gray-150 bg-gray-50/50 shadow-none saturate-50'
        }`}>
          {/* Header Gudang 1 */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 bg-blue-50 text-blue-700 rounded border border-blue-100">
                  <Warehouse className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Gudang 1 (Gudang Pusat)</h3>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Jakarta Timur (Utama)</p>
                </div>
              </div>
            </div>
            
            {canAccessGudang1 ? (
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-600" /> Terbuka
              </span>
            ) : (
              <span className="px-2 py-0.5 bg-red-50 text-red-700 border border-red-200 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Lock className="w-3 h-3" /> Dikunci
              </span>
            )}
          </div>

          {/* Locked Overlay or Table */}
          {!canAccessGudang1 ? (
            <div className="py-16 flex flex-col items-center justify-center text-center px-4">
              <div className="bg-red-50 p-3 rounded text-red-600 mb-3 border border-red-100">
                <Lock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-gray-800 text-xs">Akses Terkunci</h4>
              <p className="text-[11px] text-gray-500 max-w-xs mt-1 leading-relaxed">
                Akun Anda ({currentUser.name}) tidak memiliki otorisasi melihat Gudang Pusat. Menu ini dikunci demi keamanan data Gudang 1.
              </p>
              <div className="mt-4 p-1.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200">
                Gunakan Simulasi "Pak Marcell" atau "Budi"
              </div>
            </div>
          ) : (
            <div>
              <div className="overflow-hidden border border-gray-150 rounded mb-6">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 uppercase tracking-wider font-semibold text-[9px] border-b border-gray-200">
                      <th className="p-3">Nama Produk Aice</th>
                      <th className="p-3 text-center">Kategori</th>
                      <th className="p-3 text-right">Stok Gudang</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="p-3 font-semibold text-gray-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded bg-blue-500" />
                        Aice Toro-Toro
                      </td>
                      <td className="p-3 text-center text-gray-400">Stik Susu Cokelat</td>
                      <td className="p-3 text-right font-bold text-gray-900 font-mono">{gudang1Toro} Pcs</td>
                    </tr>
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="p-3 font-semibold text-gray-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded bg-amber-500" />
                        Aice Mochi
                      </td>
                      <td className="p-3 text-center text-gray-400">Mochi Es Krim</td>
                      <td className="p-3 text-right font-bold text-gray-900 font-mono">{gudang1Mochi} Pcs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Showcase simulation trigger */}
              <div className="p-4 bg-gray-50 rounded border border-gray-200">
                <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Simulasi Tambah Pasokan Gudang 1
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => onSetGudang1Stock(gudang1Toro + 100, gudang1Mochi)}
                    className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded text-xs font-semibold transition-colors border border-blue-150 cursor-pointer"
                  >
                    +100 Toro-Toro
                  </button>
                  <button 
                    onClick={() => onSetGudang1Stock(gudang1Toro, gudang1Mochi + 100)}
                    className="p-2 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded text-xs font-semibold transition-colors border border-blue-150 cursor-pointer"
                  >
                    +100 Mochi
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* COLUMN 2: GUDANG 2 (Gudang Cabang) */}
        <div className={`bg-white rounded-lg border p-6 transition-all relative ${
          canAccessGudang2 
            ? 'border-gray-200 shadow-sm opacity-100' 
            : 'border-gray-150 bg-gray-50/50 shadow-none saturate-50'
        }`}>
          {/* Header Gudang 2 */}
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2">
                <span className="p-2 bg-pink-50 text-pink-700 rounded border border-pink-100">
                  <Warehouse className="w-4 h-4" />
                </span>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">Gudang 2 (Gudang Cabang)</h3>
                  <p className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Bekasi Utara (Satelit)</p>
                </div>
              </div>
            </div>
            
            {canAccessGudang2 ? (
              <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                <CheckCircle className="w-3 h-3 text-emerald-600" /> Terbuka
              </span>
            ) : (
              <span className="px-2 py-0.5 bg-red-50 text-red-700 border border-red-200 rounded text-[9px] font-bold uppercase tracking-wider flex items-center gap-1">
                <Lock className="w-3 h-3" /> Dikunci
              </span>
            )}
          </div>

          {/* Locked Overlay or Table */}
          {!canAccessGudang2 ? (
            <div className="py-16 flex flex-col items-center justify-center text-center px-4">
              <div className="bg-red-50 p-3 rounded text-red-600 mb-3 border border-red-100">
                <Lock className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-gray-800 text-xs">Akses Terkunci</h4>
              <p className="text-[11px] text-gray-500 max-w-xs mt-1 leading-relaxed">
                Akun Anda ({currentUser.name}) tidak memiliki otorisasi melihat Gudang Cabang. Menu ini dikunci demi keutuhan data cabang B.
              </p>
              <div className="mt-4 p-1.5 rounded bg-amber-50 text-amber-800 text-[10px] font-semibold border border-amber-200">
                Gunakan Simulasi "Pak Marcell" atau "Andi"
              </div>
            </div>
          ) : (
            <div>
              <div className="overflow-hidden border border-gray-150 rounded mb-6">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-gray-500 uppercase tracking-wider font-semibold text-[9px] border-b border-gray-200">
                      <th className="p-3">Nama Produk Aice</th>
                      <th className="p-3 text-center">Kategori</th>
                      <th className="p-3 text-right">Stok Gudang</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="p-3 font-semibold text-gray-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded bg-blue-500" />
                        Aice Toro-Toro
                      </td>
                      <td className="p-3 text-center text-gray-400">Stik Susu Cokelat</td>
                      <td className="p-3 text-right font-bold text-gray-900 font-mono">{gudang2Toro} Pcs</td>
                    </tr>
                    <tr className="hover:bg-gray-50/40 transition-colors">
                      <td className="p-3 font-semibold text-gray-800 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded bg-amber-500" />
                        Aice Mochi
                      </td>
                      <td className="p-3 text-center text-gray-400">Mochi Es Krim</td>
                      <td className="p-3 text-right font-bold text-gray-900 font-mono">{gudang2Mochi} Pcs</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* Showcase simulation trigger */}
              <div className="p-4 bg-gray-50 rounded border border-gray-200">
                <label className="block text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  Simulasi Tambah Pasokan Gudang 2
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => onSetGudang2Stock(gudang2Toro + 100, gudang2Mochi)}
                    className="p-2 bg-pink-50 hover:bg-pink-100 text-pink-700 rounded text-xs font-semibold transition-colors border border-pink-150 cursor-pointer"
                  >
                    +100 Toro-Toro
                  </button>
                  <button 
                    onClick={() => onSetGudang2Stock(gudang2Toro, gudang2Mochi + 100)}
                    className="p-2 bg-pink-50 hover:bg-pink-100 text-pink-700 rounded text-xs font-semibold transition-colors border border-pink-150 cursor-pointer"
                  >
                    +100 Mochi
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
