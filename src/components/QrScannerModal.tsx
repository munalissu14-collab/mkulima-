import React, { useState } from 'react';
import { X, QrCode, Camera, CheckCircle2, Sparkles } from 'lucide-react';

interface QrScannerModalProps {
  onScanResult: (scannedId: string) => void;
  onClose: () => void;
}

export const QrScannerModal: React.FC<QrScannerModalProps> = ({ onScanResult, onClose }) => {
  const [selectedPreset, setSelectedPreset] = useState<string>('');

  const sampleQrs = [
    { id: 'MKV-TZ-2026-001245', name: 'Juma Hassan', crop: 'Maize & Cashew' },
    { id: 'MKV-KE-2026-008923', name: 'John Doe', crop: 'Coffee' },
    { id: 'MKV-KE-2026-008924', name: 'Sarah Mutua', crop: 'Arabica Coffee' },
    { id: 'MKV-TZ-2026-004412', name: 'Amina Said', crop: 'Horticulture' },
  ];

  const handleSimulateScan = (id: string) => {
    setSelectedPreset(id);
    setTimeout(() => {
      onScanResult(id);
    }, 600);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95">
        <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <QrCode className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-sm">Scan Digital Farmer ID</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-center space-y-5">
          {/* Simulated Viewfinder */}
          <div className="relative w-full aspect-square max-w-[260px] mx-auto bg-slate-950 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shadow-inner flex flex-col items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/10 via-transparent to-emerald-500/10 pointer-events-none"></div>

            {/* Corner Bracket Guides */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-emerald-400"></div>
            <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-emerald-400"></div>
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-emerald-400"></div>
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-emerald-400"></div>

            {/* Laser Line */}
            <div className="absolute inset-x-4 h-0.5 bg-emerald-400 shadow-[0_0_12px_#34d399] scan-animation"></div>

            <Camera className="w-10 h-10 text-emerald-400/60 mb-2 animate-pulse" />
            <p className="text-xs text-slate-300 font-medium px-4">
              Point camera at farmer credential card or select a badge below
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider text-left">
              Quick Test Badges
            </p>
            <div className="grid grid-cols-1 gap-2">
              {sampleQrs.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleSimulateScan(item.id)}
                  className={`p-3 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                    selectedPreset === item.id
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'bg-slate-50 hover:bg-emerald-50/50 border-slate-200'
                  }`}
                >
                  <div>
                    <span className="font-bold text-sm text-slate-900 block">{item.name}</span>
                    <span className="text-xs text-slate-500 font-mono">{item.id} • {item.crop}</span>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-[#006c49]">
                    <QrCode className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
