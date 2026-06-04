import React from 'react';
import { 
  LayoutDashboard, 
  Warehouse, 
  Truck, 
  ClipboardList, 
  Users, 
  Lock, 
  ShieldCheck,
  IceCream
} from 'lucide-react';
import { UserRole, User } from '../types';

interface SidebarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  currentUser: User;
  users: User[];
  onChangeRole: (role: UserRole) => void;
  onShowLockWarning: (menuName: string) => void;
}

export default function Sidebar({
  currentTab,
  setCurrentTab,
  currentUser,
  users,
  onChangeRole,
  onShowLockWarning
}: SidebarProps) {
  
  const menuItems = [
    {
      id: 'dashboard',
      label: 'Dashboard Utama',
      icon: LayoutDashboard,
      description: 'Ringkasan Bisnis & Notifikasi Stok',
      roles: ['marcell'] // Owner view typically but in showcase let others view or customize
    },
    {
      id: 'warehouse',
      label: 'Manajemen Gudang',
      icon: Warehouse,
      description: 'Stok Gudang Pusat & Cabang',
      roles: ['marcell', 'budi', 'andi']
    },
    {
      id: 'distribution',
      label: 'Distribusi & Freezer',
      icon: Truck,
      description: 'Kirim Stok ke Freezer Mitra',
      roles: ['marcell', 'budi', 'andi']
    },
    {
      id: 'sales',
      label: 'Laporan Lapangan',
      icon: ClipboardList,
      description: 'Pencatatan Freezer & Sales',
      roles: ['marcell', 'siti']
    },
    {
      id: 'users',
      label: 'Pengaturan User',
      icon: Users,
      description: 'Simulasi Hak Akses 4 User',
      roles: ['marcell', 'budi', 'andi', 'siti']
    }
  ];

  const handleMenuClick = (menuId: string, allowedRoles: string[], label: string) => {
    if (currentUser.role === 'marcell' || allowedRoles.includes(currentUser.role)) {
      setCurrentTab(menuId);
    } else {
      onShowLockWarning(label);
    }
  };

  return (
    <aside className="w-72 bg-gray-905 bg-[#111827] text-gray-100 flex flex-col border-r border-gray-800 h-screen shrink-0">
      {/* Brand Logo */}
      <div className="p-6 border-b border-gray-800 flex flex-col justify-center">
        <h1 className="font-bold text-xl tracking-tight text-white uppercase">
          AICE<span className="text-blue-400">STOCK</span>
        </h1>
        <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1 font-semibold">
          Owner Dashboard v1.0
        </p>
      </div>

      {/* Interactive Active User Switcher */}
      <div className="p-4 mx-4 my-4 bg-gray-800/40 rounded-lg border border-gray-800 transition-all">
        <div className="flex items-center gap-3">
          <div className="relative">
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-10 h-10 rounded-full object-cover border border-blue-500/30"
            />
            <div className="absolute -bottom-0.5 -right-0.5 bg-emerald-500 w-3 h-3 rounded-full border border-gray-900" />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-xs text-gray-200 truncate">{currentUser.name}</h4>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                {currentUser.roleName}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-3 pt-3 border-t border-gray-800">
          <label className="block text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1.5">
            Simulasi Hak Akses:
          </label>
          <select
            value={currentUser.role}
            onChange={(e) => onChangeRole(e.target.value as UserRole)}
            className="w-full bg-gray-950 border border-gray-800 rounded py-1 px-2.5 text-xs text-gray-300 outline-none focus:border-blue-500 cursor-pointer transition-colors"
          >
            {users.map((u) => (
              <option key={u.id} value={u.role}>
                {u.name} ({u.roleName})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1 overflow-y-auto">
        <div className="text-[10px] font-bold text-gray-500 tracking-wider uppercase px-6 mb-3">
          Sistem Navigasi
        </div>
        {menuItems.map((item) => {
          const isAllowed = currentUser.role === 'marcell' || item.roles.includes(currentUser.role);
          const isActive = currentTab === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => handleMenuClick(item.id, item.roles, item.label)}
              className={`w-full text-left flex items-center justify-between py-3 px-6 transition-all duration-150 group relative border-l-3 ${
                isActive
                  ? 'bg-white/10 border-blue-500 text-white font-semibold'
                  : 'border-transparent text-gray-400 hover:bg-white/5 hover:text-white'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`transition-colors ${
                  isActive ? 'text-blue-400' : 'text-gray-500 group-hover:text-gray-350'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs tracking-tight">{item.label}</p>
                </div>
              </div>

              {!isAllowed && (
                <div className="text-gray-500 flex items-center">
                  <Lock className="w-3 h-3 text-red-550/80" />
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer Info */}
      <div className="p-4 bg-gray-950/60 border-t border-gray-800 flex items-center justify-between text-[10px] text-gray-500">
        <div className="flex items-center gap-1.5 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-550" />
          <span>Role RBAC Active</span>
        </div>
        <span className="bg-gray-800 text-gray-400 px-1.5 py-0.5 rounded text-[9px] uppercase font-semibold">Demo</span>
      </div>
    </aside>
  );
}
