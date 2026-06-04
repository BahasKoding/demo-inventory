import React from 'react';
import { 
  Users, 
  Check, 
  X, 
  ShieldCheck, 
  ShieldX, 
  Key, 
  ArrowRight,
  Sparkles,
  Zap,
  Lock,
  Unlock
} from 'lucide-react';
import { User, UserRole } from '../types';

interface UserManagementViewProps {
  users: User[];
  currentUser: User;
  onSelectUser: (role: UserRole) => void;
}

export default function UserManagementView({
  users,
  currentUser,
  onSelectUser
}: UserManagementViewProps) {
  
  // Matrix permissions mapping for the matrix visualization
  // Menus: Dashboard, Gudang 1, Gudang 2, Kirim Stok, Laporan Laku, Pengaturan
  const permissionsMatrix = [
    {
      roleName: 'Owner (Pak Marcell)',
      menus: {
        dashboard: 'full',
        gudang1: 'full',
        gudang2: 'full',
        kirim_stok: 'full',
        laporan_laku: 'full',
        pengaturan: 'full'
      }
    },
    {
      roleName: 'Admin Gudang 1 (Budi)',
      menus: {
        dashboard: 'none',
        gudang1: 'full',
        gudang2: 'none',
        kirim_stok: 'full',
        laporan_laku: 'none',
        pengaturan: 'view'
      }
    },
    {
      roleName: 'Admin Gudang 2 (Andi)',
      menus: {
        dashboard: 'none',
        gudang1: 'none',
        gudang2: 'full',
        kirim_stok: 'full',
        laporan_laku: 'none',
        pengaturan: 'view'
      }
    },
    {
      roleName: 'Sales Lapangan (Siti)',
      menus: {
        dashboard: 'none',
        gudang1: 'none',
        gudang2: 'none',
        kirim_stok: 'none',
        laporan_laku: 'full',
        pengaturan: 'view'
      }
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Pengaturan User & Simulasi Hak Akses (RBAC)
          </h2>
          <p className="text-gray-500 text-xs mt-1">
            Visualisasi pembagian tugas 4 user secara grafis (Role-Based Access Control) untuk pencegahan manipulasi persediaan.
          </p>
        </div>
        <div className="flex bg-gray-50 text-gray-700 px-3 py-1.5 rounded border border-gray-200 text-xs font-semibold items-center gap-1.5">
          <Key className="w-4 h-4 text-blue-600" />
          <span className="font-bold uppercase tracking-wider text-[10px]">Sistem Keamanan Berlapis</span>
        </div>
      </div>

      {/* Table grid of 4 Dummy Users */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">
            Tabel Otoritas & Keamanan 4 User Utama
          </h3>
          <span className="text-xs text-gray-400 font-medium">Total: 4 User Terdaftar</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs border-collapse">
            <thead>
              <tr className="bg-gray-50 text-gray-400 uppercase tracking-wider font-bold text-[10px] border-b border-gray-200">
                <th className="p-4">Foto / Profil</th>
                <th className="p-4">Peran Sistem (Role)</th>
                <th className="p-4">Otoritas Menu</th>
                <th className="p-4">Tindakan Demo</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => {
                const isActive = currentUser.role === u.role;
                return (
                  <tr key={u.id} className={`hover:bg-gray-50/50 transition-colors ${isActive ? 'bg-blue-50/30' : ''}`}>
                    {/* User Profile */}
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img 
                            src={u.avatar} 
                            alt={u.name} 
                            className="w-10 h-10 rounded object-cover border border-gray-200 shadow-sm"
                          />
                          {isActive && (
                            <span className="absolute bottom-[-1px] right-[-1px] bg-blue-600 rounded-full p-0.5 text-white border border-white">
                              <Zap className="w-2 h-2 fill-current" />
                            </span>
                          )}
                        </div>
                        <div>
                          <p className="font-bold text-gray-900 text-sm">{u.name}</p>
                          <p className="text-gray-400 text-xs mt-0.5">{u.description}</p>
                        </div>
                      </div>
                    </td>

                    {/* Role name with badge */}
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${
                        u.role === 'marcell' 
                          ? 'bg-amber-50 text-amber-700 border-amber-200' 
                          : u.role === 'siti'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-blue-50 text-blue-750 border-blue-200'
                      }`}>
                        {u.roleName}
                      </span>
                    </td>

                    {/* Allowed Navigation highlights */}
                    <td className="p-4">
                      <div className="flex flex-wrap gap-1">
                        {u.allowedMenus.map((m, idx) => (
                          <span key={idx} className="bg-gray-100 text-gray-700 rounded px-2 py-0.5 text-[10px] font-semibold border border-gray-200/50">
                            {m}
                          </span>
                        ))}
                      </div>
                    </td>

                    {/* Demo simulator trigger */}
                    <td className="p-4">
                      {isActive ? (
                        <div className="inline-flex items-center gap-1.5 text-[10px] text-blue-700 font-bold bg-blue-50 py-1 px-2.5 rounded border border-blue-200 uppercase tracking-wider">
                          🟢 Sedang Aktif
                        </div>
                      ) : (
                        <button
                          onClick={() => onSelectUser(u.role)}
                          className="py-1 px-3 bg-[#111827] hover:bg-gray-800 text-white rounded text-[10px] font-bold uppercase tracking-wider transition-all inline-flex items-center gap-1 cursor-pointer"
                        >
                          Simulasikan <ArrowRight className="w-3 h-3" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* MATRIX PERMISSION CHART */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 space-y-4">
        <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">
          Matriks Izin Modul Distribusi Es Krim
        </h3>
        
        <div className="overflow-x-auto text-xs">
          <table className="w-full text-center border-collapse border border-gray-200">
            <thead>
              <tr className="bg-gray-55 bg-gray-50 text-gray-500 text-[10px] uppercase font-bold border-b border-gray-200">
                <th className="p-3 text-left border-r border-gray-200 font-bold">Menu / Modul</th>
                <th className="p-3 border-r border-gray-200">Dashboard Utama</th>
                <th className="p-3 border-r border-gray-200">Gudang 1 (Pusat)</th>
                <th className="p-3 border-r border-gray-200">Gudang 2 (Cabang)</th>
                <th className="p-3 border-r border-gray-200">Distribusi Logistics</th>
                <th className="p-3">Laporan Sales HP</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {permissionsMatrix.map((row, idx) => (
                <tr key={idx} className="hover:bg-gray-50/50">
                  <td className="p-3 text-left font-bold border-r border-gray-200 text-gray-800">{row.roleName}</td>
                  
                  {/* Dashboard */}
                  <td className="p-3 border-r border-gray-200">
                    {row.menus.dashboard === 'full' ? (
                      <span className="inline-flex items-center justify-center text-emerald-600 bg-emerald-50 rounded p-1"><Check className="w-4 h-4" /></span>
                    ) : (
                      <span className="inline-flex items-center justify-center text-red-500 bg-red-50 rounded p-1"><X className="w-4 h-4" /></span>
                    )}
                  </td>

                  {/* Gudang 1 */}
                  <td className="p-3 border-r border-gray-200">
                    {row.menus.gudang1 === 'full' ? (
                      <span className="inline-flex items-center justify-center text-emerald-600 bg-emerald-50 rounded p-1"><Check className="w-4 h-4" /></span>
                    ) : (
                      <span className="inline-flex items-center justify-center text-red-500 bg-red-50 rounded p-1"><X className="w-4 h-4" /></span>
                    )}
                  </td>

                  {/* Gudang 2 */}
                  <td className="p-3 border-r border-gray-200">
                    {row.menus.gudang2 === 'full' ? (
                      <span className="inline-flex items-center justify-center text-emerald-600 bg-emerald-50 rounded p-1"><Check className="w-4 h-4" /></span>
                    ) : (
                      <span className="inline-flex items-center justify-center text-red-500 bg-red-50 rounded p-1"><X className="w-4 h-4" /></span>
                    )}
                  </td>

                  {/* Kirim Stok */}
                  <td className="p-3 border-r border-gray-200">
                    {row.menus.kirim_stok === 'full' ? (
                      <span className="inline-flex items-center justify-center text-emerald-600 bg-emerald-50 rounded p-1"><Check className="w-4 h-4" /></span>
                    ) : (
                      <span className="inline-flex items-center justify-center text-red-500 bg-red-50 rounded p-1"><X className="w-4 h-4" /></span>
                    )}
                  </td>

                  {/* Laporan laku */}
                  <td className="p-3">
                    {row.menus.laporan_laku === 'full' ? (
                      <span className="inline-flex items-center justify-center text-emerald-600 bg-emerald-50 rounded p-1"><Check className="w-4 h-4" /></span>
                    ) : (
                      <span className="inline-flex items-center justify-center text-red-500 bg-red-50 rounded p-1"><X className="w-4 h-4" /></span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
    </div>
  );
}
