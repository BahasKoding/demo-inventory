import React, { useState } from 'react';
import { 
  Truck, 
  ArrowRightLeft, 
  Warehouse, 
  Inbox, 
  CheckCircle,
  AlertCircle,
  TrendingDown,
  Sparkles,
  Info
} from 'lucide-react';
import { User, MutationLog } from '../types';

interface DistributionViewProps {
  currentUser: User;
  gudang1Toro: number;
  gudang1Mochi: number;
  gudang2Toro: number;
  gudang2Mochi: number;
  freezerAToro: number;
  freezerAMochi: number;
  freezerBToro: number;
  freezerBMochi: number;
  onDistribute: (
    source: string, 
    destination: string, 
    product: string, 
    qty: number
  ) => { success: boolean; message: string };
  logs: MutationLog[];
}

export default function DistributionView({
  currentUser,
  gudang1Toro,
  gudang1Mochi,
  gudang2Toro,
  gudang2Mochi,
  freezerAToro,
  freezerAMochi,
  freezerBToro,
  freezerBMochi,
  onDistribute,
  logs
}: DistributionViewProps) {
  
  const [source, setSource] = useState('gudang1');
  const [destination, setDestination] = useState('freezerA');
  const [product, setProduct] = useState('toro');
  const [qty, setQty] = useState<number>(50);
  
  // Custom Modal State for showcase
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [errorText, setErrorText] = useState('');

  // Helper to find available stock at source
  const getSourceStock = () => {
    if (source === 'gudang1') {
      return product === 'toro' ? gudang1Toro : gudang1Mochi;
    } else {
      return product === 'toro' ? gudang2Toro : gudang2Mochi;
    }
  };

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorText('');

    const availableStock = getSourceStock();
    if (qty <= 0) {
      setErrorText('Jumlah distribusi harus lebih dari 0 pcs.');
      return;
    }
    if (qty > availableStock) {
      setErrorText(`Stok sumber tidak mencukupi! Tersedia hanya ${availableStock} Pcs.`);
      return;
    }

    // Perform distribution trigger (elevates state up to App.tsx)
    const result = onDistribute(source, destination, product, qty);
    
    if (result.success) {
      setModalMessage(result.message);
      setShowSuccessModal(true);
      // Trigger native browser alert too if requested, or just have a gorgeous dialog
      // alert(result.message); // Commented to prevent window popups blocking, but active internally
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header Info */}
      <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-gray-900 flex items-center gap-2">
            <Truck className="w-5 h-5 text-blue-600" />
            Distribusi Logistik & Pengiriman Freezer
          </h2>
          <p className="text-gray-500 text-xs mt-1">
            Modul pengiriman barang dari Gudang Pusat/Cabang langsung menuju freezer konsinyasi mitra warung secara transparan.
          </p>
        </div>
        <div className="bg-gray-50 px-3 py-1.5 rounded border border-gray-200 text-xs flex items-center gap-2 text-gray-700">
          <Warehouse className="w-4 h-4 text-blue-600" />
          <span className="font-semibold uppercase tracking-wider text-[10px]">Multi-Origin Route Mode</span>
        </div>
      </div>

      {/* Grid: Form on Left, Target Status Visualizers on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Input Form */}
        <div className="lg:col-span-7 bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
            <span className="p-1.5 bg-blue-50 text-blue-700 rounded border border-blue-100">
              <ArrowRightLeft className="w-4 h-4" />
            </span>
            <h3 className="font-bold text-gray-900 text-sm">Form Simulasi Distribusi Es Krim</h3>
          </div>

          <form onSubmit={handleSimulate} className="space-y-5">
            {/* Row 1: Source and Target */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  1. Pilih Gudang Asal (Origin)
                </label>
                <select
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="w-full bg-gray-55 bg-gray-50 border border-gray-200 focus:border-blue-500 rounded py-2 px-3 text-xs text-gray-800 outline-none transition-colors cursor-pointer"
                >
                  <option value="gudang1">Gudang 1 (Gudang Pusat)</option>
                  <option value="gudang2">Gudang 2 (Gudang Cabang)</option>
                </select>
                <span className="text-[10px] text-gray-400 mt-1.5 block font-medium">
                  Stok saat ini: {source === 'gudang1' ? `Toro: ${gudang1Toro} | Mochi: ${gudang1Mochi}` : `Toro: ${gudang2Toro} | Mochi: ${gudang2Mochi}`} Pcs
                </span>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  2. Pilih Freezer Tujuan (Destination)
                </label>
                <select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 rounded py-2 px-3 text-xs text-gray-800 outline-none transition-colors cursor-pointer"
                >
                  <option value="freezerA">Freezer A - Warung Berkah</option>
                  <option value="freezerB">Freezer B - Toko Utama</option>
                </select>
                <span className="text-[10px] text-gray-400 mt-1.5 block font-medium">
                  Stok sekarang: {destination === 'freezerA' ? `Toro: ${freezerAToro} | Mochi: ${freezerAMochi}` : `Toro: ${freezerBToro} | Mochi: ${freezerBMochi}`} Pcs
                </span>
              </div>
            </div>

            {/* Row 2: Product and Amount */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  3. Pilih Produk Aice
                </label>
                <select
                  value={product}
                  onChange={(e) => setProduct(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 rounded py-2 px-3 text-xs text-gray-800 outline-none transition-colors cursor-pointer"
                >
                  <option value="toro">Aice Toro-Toro (Stik Cokelat)</option>
                  <option value="mochi">Aice Mochi (Es Krim Mochi)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2">
                  4. Jumlah Distribusi (Pcs)
                </label>
                <input
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full bg-gray-50 border border-gray-200 focus:border-blue-500 rounded py-2 px-3 text-xs text-slate-900 font-mono focus:bg-white outline-none transition-colors"
                />
              </div>
            </div>

            {errorText && (
              <div className="p-3.5 bg-rose-50 text-rose-700 border border-rose-150 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="font-semibold">{errorText}</span>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-2.5 bg-[#111827] text-white rounded text-xs font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2 uppercase tracking-wider shadow-sm cursor-pointer"
            >
              <Truck className="w-4 h-4" />
              Simulasi Distribusi Stok
            </button>
          </form>
        </div>

        {/* Right Column: Visual stock status of both destinations */}
        <div className="lg:col-span-5 bg-white p-6 rounded-lg border border-gray-200 shadow-sm space-y-4">
          <h3 className="font-bold text-gray-900 text-xs uppercase tracking-wider">
            Live Preview Status Tujuan
          </h3>

          <div className="space-y-3">
            {/* Destination A */}
            <div className="p-4 rounded border border-gray-200 bg-gray-50/50">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-xs text-gray-850">Freezer A - Warung Berkah</h4>
                  <p className="text-[10px] text-gray-400">Jalur Distribusi Rutin</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-250 uppercase tracking-wider">Aktif</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-2.5 rounded border border-gray-200 text-center shadow-sm">
                  <span className="text-[10px] text-gray-450 block truncate font-medium">Toro-Toro</span>
                  <span className="font-mono font-bold text-gray-900 text-sm mt-0.5 block">{freezerAToro} Pcs</span>
                </div>
                <div className="bg-white p-2.5 rounded border border-gray-200 text-center shadow-sm">
                  <span className="text-[10px] text-gray-450 block truncate font-medium">Mochi</span>
                  <span className="font-mono font-bold text-gray-900 text-sm mt-0.5 block">{freezerAMochi} Pcs</span>
                </div>
              </div>
            </div>

            {/* Destination B */}
            <div className="p-4 rounded border border-gray-200 bg-gray-50/50">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-xs text-gray-850">Freezer B - Toko Utama</h4>
                  <p className="text-[10px] text-gray-400">Jalur Distribusi Satelit</p>
                </div>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[9px] font-bold border border-emerald-250 uppercase tracking-wider">Aktif</span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-white p-2.5 rounded border border-gray-200 text-center shadow-sm">
                  <span className="text-[10px] text-gray-450 block truncate font-medium">Toro-Toro</span>
                  <span className="font-mono font-bold text-gray-900 text-sm mt-0.5 block">{freezerBToro} Pcs</span>
                </div>
                <div className="bg-white p-2.5 rounded border border-gray-200 text-center shadow-sm">
                  <span className="text-[10px] text-gray-450 block truncate font-medium">Mochi</span>
                  <span className="font-mono font-bold text-gray-900 text-sm mt-0.5 block">{freezerBMochi} Pcs</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* SUCCESS MODAL DIALOG POPUP */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-slate-905 bg-[#111827]/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg max-w-sm w-full p-6 border border-gray-200 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <div className="flex flex-col items-center text-center font-sans">
              <div className="bg-emerald-50 p-3 rounded text-emerald-600 mb-4 border border-emerald-100">
                <CheckCircle className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 text-base">Distribusi Berhasil!</h3>
              <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                {modalMessage}
              </p>
              <p className="text-[11px] bg-gray-50 text-gray-500 px-3 py-1.5 rounded border border-gray-200 mt-4 max-w-xs font-mono">
                Stok Asal berkurang & Stok Freezer bertambah instan.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full mt-6 py-2.5 bg-[#111827] hover:bg-gray-800 text-white rounded text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
              >
                Tutup Simulasi
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
