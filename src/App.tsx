import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  Settings, 
  HelpCircle, 
  MessageSquare, 
  Lock, 
  Unlock, 
  X, 
  ShieldAlert,
  Info,
  UserCheck
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import WarehouseView from './components/WarehouseView';
import DistributionView from './components/DistributionView';
import SalesView from './components/SalesView';
import UserManagementView from './components/UserManagementView';
import { User, UserRole, MutationLog } from './types';

export default function App() {
  // ----------------------------------------------------
  // SIMULATOR USERS DEFINITIONS
  // ----------------------------------------------------
  const users: User[] = [
    {
      id: 'usr-1',
      name: 'Pak Marcell',
      roleName: 'Owner / Direktur',
      role: 'marcell',
      description: 'Pemegang saham & pengendali operasional penuh.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      allowedMenus: ['Dashboard Utama', 'Manajemen Gudang', 'Distribusi & Freezer', 'Laporan Lapangan', 'Pengaturan User']
    },
    {
      id: 'usr-2',
      name: 'Budi Hartono',
      roleName: 'Admin Gudang 1',
      role: 'budi',
      description: 'Pengelola inventaris & pasokan Gudang Pusat.',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      allowedMenus: ['Manajemen Gudang (G1)', 'Distribusi & Freezer', 'Pengaturan User']
    },
    {
      id: 'usr-3',
      name: 'Andi Wijaya',
      roleName: 'Admin Gudang 2',
      role: 'andi',
      description: 'Pengelola inventaris & pasokan Gudang Cabang.',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      allowedMenus: ['Manajemen Gudang (G2)', 'Distribusi & Freezer', 'Pengaturan User']
    },
    {
      id: 'usr-4',
      name: 'Siti Rahma',
      roleName: 'Sales Lapangan',
      role: 'siti',
      description: 'Petugas lapangan kontrol freezer & input omzet.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      allowedMenus: ['Laporan Lapangan', 'Pengaturan User']
    }
  ];

  // ----------------------------------------------------
  // SEAMLESS RE-ACTIVE SYSTEM STATE
  // ----------------------------------------------------
  const [currentUser, setCurrentUser] = useState<User>(users[0]);
  const [currentTab, setCurrentTab] = useState<string>('dashboard');

  // G1 Stock
  const [gudang1Toro, setGudang1Toro] = useState<number>(500);
  const [gudang1Mochi, setGudang1Mochi] = useState<number>(300);

  // G2 Stock
  const [gudang2Toro, setGudang2Toro] = useState<number>(200);
  const [gudang2Mochi, setGudang2Mochi] = useState<number>(100);

  // Freezer A (Warung Berkah)
  const [freezerAToro, setFreezerAToro] = useState<number>(50);
  const [freezerAMochi, setFreezerAMochi] = useState<number>(30);

  // Freezer B (Toko Utama)
  const [freezerBToro, setFreezerBToro] = useState<number>(40);
  const [freezerBMochi, setFreezerBMochi] = useState<number>(30);

  // Totals
  const [totalSoldStock, setTotalSoldStock] = useState<number>(1200);
  
  // Realtime Activity Logs feed
  const [logs, setLogs] = useState<MutationLog[]>([
    {
      id: 'g-1',
      timestamp: '06:21:10',
      type: 'system',
      message: 'Sistem Inisialisasi: Stok Awal terpasang aman di server dummy.',
      user: 'Sistem Pusat',
      quantity: 1150,
      badgeColor: 'bg-slate-100 text-slate-700 border-slate-200'
    }
  ]);

  // Warning Alerts Notification State
  const [warningMessage, setWarningMessage] = useState<string>("Semua Stok Freezer Aman (> 25 Pcs)");

  // Live Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'info' | 'warning' | 'success'>('info');

  // ----------------------------------------------------
  // AUTOMATED WATCHERS FOR ALERTS
  // ----------------------------------------------------
  useEffect(() => {
    const freezerATotal = freezerAToro + freezerAMochi;
    const freezerBTotal = freezerBToro + freezerBMochi;

    if (freezerATotal < 20 || freezerBTotal < 20) {
      setWarningMessage("⚠️ Peringatan Kritis: Stok Freezer Mitra Di Bawah 20 Pcs!");
    } else if (freezerATotal <= 35) {
      setWarningMessage("🚨 Freezer A - Warung Berkah sisa " + freezerATotal + " Pcs, butuh segera kirim es!");
    } else if (freezerBTotal <= 35) {
      setWarningMessage("🚨 Freezer B - Toko Utama sisa " + freezerBTotal + " Pcs, butuh pasokan baru!");
    } else {
      setWarningMessage("✅ Semua Freezer Aman (Toro & Mochi Cukup)");
    }
  }, [freezerAToro, freezerAMochi, freezerBToro, freezerBMochi]);

  // ----------------------------------------------------
  // ACTION HANDLERS
  // ----------------------------------------------------
  const handleShowToast = (message: string, type: 'info' | 'warning' | 'success' = 'info') => {
    setToastMessage(message);
    setToastType(type);
    setTimeout(() => {
      setToastMessage(null);
    }, 4500);
  };

  const handleShowLockWarning = (menuName: string) => {
    handleShowToast(`🔒 Akses Ditolak: Modul [${menuName}] terkunci untuk peran ${currentUser.roleName}!`, 'warning');
  };

  const handleChangeRole = (role: UserRole) => {
    const targetUser = users.find((u) => u.role === role);
    if (targetUser) {
      setCurrentUser(targetUser);
      handleShowToast(`Simulasi Aktif: Beralih ke akun ${targetUser.name} (${targetUser.roleName})`, 'success');

      // Adjust tabs based on access rules safely
      if (role === 'siti') {
        setCurrentTab('sales'); // Siti only has sales or users, fallback to sales
      } else if (role === 'budi' || role === 'andi') {
        if (currentTab === 'dashboard' || currentTab === 'sales') {
          setCurrentTab('warehouse'); // Budi & Andi don't see dashboard directly
        }
      }
    }
  };

  // Handles Warehouse Pasokan triggers directly in state
  const handleSetGudang1Stock = (toro: number, mochi: number) => {
    const changeToro = toro - gudang1Toro;
    const changeMochi = mochi - gudang1Mochi;
    setGudang1Toro(toro);
    setGudang1Mochi(mochi);

    const netChange = changeToro + changeMochi;
    handleShowToast(`Berhasil menambah stok Gudang Pusat (+${netChange} Pcs)`, 'success');

    const newLogItem: MutationLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      type: 'distribusi',
      message: `Pasokan baru ditambahkan ke Gudang 1: Toro-Toro (+${changeToro}), Mochi (+${changeMochi})`,
      user: currentUser.name,
      quantity: netChange,
      badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200'
    };
    setLogs((prev) => [newLogItem, ...prev]);
  };

  const handleSetGudang2Stock = (toro: number, mochi: number) => {
    const changeToro = toro - gudang2Toro;
    const changeMochi = mochi - gudang2Mochi;
    setGudang2Toro(toro);
    setGudang2Mochi(mochi);

    const netChange = changeToro + changeMochi;
    handleShowToast(`Berhasil menambah stok Gudang Cabang (+${netChange} Pcs)`, 'success');

    const newLogItem: MutationLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      type: 'distribusi',
      message: `Pasokan baru ditambahkan ke Gudang 2: Toro-Toro (+${changeToro}), Mochi (+${changeMochi})`,
      user: currentUser.name,
      quantity: netChange,
      badgeColor: 'bg-pink-50 text-pink-700 border-pink-200'
    };
    setLogs((prev) => [newLogItem, ...prev]);
  };

  // Handles distribution form simulation
  const handleDistribute = (
    source: string, 
    destination: string, 
    product: string, 
    qty: number
  ): { success: boolean; message: string } => {
    
    // Check Source Availability
    if (source === 'gudang1') {
      if (product === 'toro') {
        if (qty > gudang1Toro) return { success: false, message: 'Stok Toro-Toro di Gudang 1 tidak cukup' };
        setGudang1Toro((prev) => prev - qty);
      } else {
        if (qty > gudang1Mochi) return { success: false, message: 'Stok Mochi di Gudang 1 tidak cukup' };
        setGudang1Mochi((prev) => prev - qty);
      }
    } else {
      if (product === 'toro') {
        if (qty > gudang2Toro) return { success: false, message: 'Stok Toro-Toro di Gudang 2 tidak cukup' };
        setGudang2Toro((prev) => prev - qty);
      } else {
        if (qty > gudang2Mochi) return { success: false, message: 'Stok Mochi di Gudang 2 tidak cukup' };
        setGudang2Mochi((prev) => prev - qty);
      }
    }

    // Add to Destination
    const prodName = product === 'toro' ? 'Aice Toro-Toro' : 'Aice Mochi';
    const sourceLabel = source === 'gudang1' ? 'Gudang Pusat (1)' : 'Gudang Cabang (2)';
    const destLabel = destination === 'freezerA' ? 'Freezer A - Warung Berkah' : 'Freezer B - Toko Utama';

    if (destination === 'freezerA') {
      if (product === 'toro') {
        setFreezerAToro((prev) => prev + qty);
      } else {
        setFreezerAMochi((prev) => prev + qty);
      }
    } else {
      if (product === 'toro') {
        setFreezerBToro((prev) => prev + qty);
      } else {
        setFreezerBMochi((prev) => prev + qty);
      }
    }

    // Add to Logs
    const detailedMessage = `Kirim ${qty} Pcs ${prodName} dari ${sourceLabel} ke ${destLabel}`;
    
    const newLogItem: MutationLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      type: 'distribusi',
      message: detailedMessage,
      user: currentUser.name,
      quantity: qty,
      badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    };

    setLogs((prev) => [newLogItem, ...prev]);
    handleShowToast(`Logistik Berhasil: +${qty} Pcs terkirim ke tujuan!`, 'success');

    return { 
      success: true, 
      message: `Stok sebesar ${qty} Pcs ${prodName} berhasil dipindahkan secara visual dari ${sourceLabel} ke ${destLabel}.`
    };
  };

  // Handles Sales Lapangan reporting
  const handleReportSales = (
    freezerId: string, 
    qtyToro: number, 
    qtyMochi: number
  ): { success: boolean; message: string } => {
    
    // Substract from Freezer Stock
    const destLabel = freezerId === 'freezerA' ? 'Freezer A - Warung Berkah' : 'Freezer B - Toko Utama';

    if (freezerId === 'freezerA') {
      setFreezerAToro((prev) => Math.max(0, prev - qtyToro));
      setFreezerAMochi((prev) => Math.max(0, prev - qtyMochi));
    } else {
      setFreezerBToro((prev) => Math.max(0, prev - qtyToro));
      setFreezerBMochi((prev) => Math.max(0, prev - qtyMochi));
    }

    // Add to Total Sold Stock Monthly
    const totalAdded = qtyToro + qtyMochi;
    setTotalSoldStock((prev) => prev + totalAdded);

    // Add to logs
    const detailedMessage = `Sales Lapangan melaporkan penjualan di ${destLabel}: Toro-Toro (-${qtyToro}), Mochi (-${qtyMochi})`;
    
    const newLogItem: MutationLog = {
      id: `log-${Date.now()}`,
      timestamp: new Date().toTimeString().split(' ')[0],
      type: 'sales',
      message: detailedMessage,
      user: currentUser.name,
      quantity: totalAdded,
      badgeColor: 'bg-amber-50 text-amber-700 border-amber-200'
    };

    setLogs((prev) => [newLogItem, ...prev]);
    handleShowToast(`Sales Terlaporkan: Sisa stok freezer ${destLabel} berkurang!`, 'success');

    return {
      success: true,
      message: `Laporan masuk! Sisa freezer berkurang ${totalAdded} Pcs dan dialihkan ke metrik akumulasi penjualan bulanan owner.`
    };
  };

  // Calculate dynamic totals for cards
  const totalWarehouseStock = gudang1Toro + gudang1Mochi + gudang2Toro + gudang2Mochi;
  const totalFreezerStock = freezerAToro + freezerAMochi + freezerBToro + freezerBMochi;

  return (
    <div className="flex bg-gray-50 min-h-screen text-gray-850 font-sans">
      
      {/* 1. Sidebar Left */}
      <Sidebar 
        currentTab={currentTab}
        setCurrentTab={setCurrentTab}
        currentUser={currentUser}
        users={users}
        onChangeRole={handleChangeRole}
        onShowLockWarning={handleShowLockWarning}
      />

      {/* 2. Main Area Panel */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Flat Glass Header Row */}
        <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-mono tracking-wider text-gray-400 font-bold">
              MONITORING OPERASIONAL
            </span>
            <span className="h-4 w-px bg-gray-250" />
            <span className="text-xs bg-gray-50 text-gray-800 px-2.5 py-1 rounded border border-gray-200 flex items-center gap-1 font-bold">
              <UserCheck className="w-3.5 h-3.5 text-blue-600" /> Akun Terpilih: {currentUser.name} 
            </span>
          </div>

          <div className="flex items-center gap-4">
            {/* Quick Helper button */}
            <span className="text-[10px] text-green-600 font-bold uppercase tracking-wider flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 inline-block animate-pulse" />
              SISTEM AKTIF
            </span>
            <span className="h-4 w-px bg-gray-200" />
            <button className="p-2 relative rounded hover:bg-gray-50 transition-colors text-gray-400 hover:text-gray-700 cursor-pointer">
              <Bell className="w-4 h-4" />
              <div className="absolute top-1 right-1 bg-blue-600 w-2 h-2 rounded-full border border-white" />
            </button>
            <button className="p-2 rounded hover:bg-gray-50 transition-colors text-gray-400 hover:text-gray-700 cursor-pointer">
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Outer scrolling content body viewport */}
        <div className="flex-1 overflow-y-auto p-8 max-w-7xl w-full mx-auto">
          
          {/* Dynamic Render Tab Page Container with Framer Motion slide up */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {currentTab === 'dashboard' && (
                <DashboardView 
                  totalWarehouseStock={totalWarehouseStock}
                  totalFreezerStock={totalFreezerStock}
                  totalSoldStock={totalSoldStock}
                  warningMessage={warningMessage}
                  onNavigateToTab={setCurrentTab}
                  logs={logs}
                  currentUser={currentUser}
                  gudang1Toro={gudang1Toro}
                  gudang1Mochi={gudang1Mochi}
                  gudang2Toro={gudang2Toro}
                  gudang2Mochi={gudang2Mochi}
                  freezerAToro={freezerAToro}
                  freezerAMochi={freezerAMochi}
                  freezerBToro={freezerBToro}
                  freezerBMochi={freezerBMochi}
                />
              )}

              {currentTab === 'warehouse' && (
                <WarehouseView 
                  currentUser={currentUser}
                  gudang1Toro={gudang1Toro}
                  gudang1Mochi={gudang1Mochi}
                  gudang2Toro={gudang2Toro}
                  gudang2Mochi={gudang2Mochi}
                  onSetGudang1Stock={handleSetGudang1Stock}
                  onSetGudang2Stock={handleSetGudang2Stock}
                />
              )}

              {currentTab === 'distribution' && (
                <DistributionView 
                  currentUser={currentUser}
                  gudang1Toro={gudang1Toro}
                  gudang1Mochi={gudang1Mochi}
                  gudang2Toro={gudang2Toro}
                  gudang2Mochi={gudang2Mochi}
                  freezerAToro={freezerAToro}
                  freezerAMochi={freezerAMochi}
                  freezerBToro={freezerBToro}
                  freezerBMochi={freezerBMochi}
                  onDistribute={handleDistribute}
                  logs={logs}
                />
              )}

              {currentTab === 'sales' && (
                <SalesView 
                  currentUser={currentUser}
                  freezerAToro={freezerAToro}
                  freezerAMochi={freezerAMochi}
                  freezerBToro={freezerBToro}
                  freezerBMochi={freezerBMochi}
                  onReportSales={handleReportSales}
                  totalSoldStock={totalSoldStock}
                />
              )}

              {currentTab === 'users' && (
                <UserManagementView 
                  users={users}
                  currentUser={currentUser}
                  onSelectUser={handleChangeRole}
                />
              )}
            </motion.div>
          </AnimatePresence>

        </div>
      </main>

      {/* TOAST SYSTEM ACCORDING TO SYSTEM HIGHLIGHT EVENTS */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm w-full"
          >
            <div className={`p-4 rounded border flex items-start gap-3 shadow-lg ${
              toastType === 'success' 
                ? 'bg-[#111827] border-emerald-500/30 text-white' 
                : toastType === 'warning'
                ? 'bg-red-950 border-red-500/40 text-red-100'
                : 'bg-[#111827] border-gray-700 text-gray-100'
            }`}>
              <div className="shrink-0 mt-0.5 font-bold">
                {toastType === 'success' && <span className="text-emerald-400">✓</span>}
                {toastType === 'warning' && <ShieldAlert className="w-4 h-4 text-red-400" />}
                {toastType === 'info' && <Info className="w-4 h-4 text-blue-400" />}
              </div>
              <div className="flex-1 text-xs">
                <p className="font-bold uppercase tracking-wide text-[10px] text-gray-300">Notifikasi Demo</p>
                <p className="opacity-90 mt-0.5 leading-relaxed">{toastMessage}</p>
              </div>
              <button 
                onClick={() => setToastMessage(null)}
                className="opacity-60 hover:opacity-100 text-xs text-gray-400 cursor-pointer"
              >
                ✕
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
