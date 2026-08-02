import React from 'react';
import { FarmerRecord } from '../types';
import { X, Download, Printer, CheckCircle2, ShieldCheck, QrCode, Copy, Check } from 'lucide-react';

interface CertificateModalProps {
  farmer: FarmerRecord;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ farmer, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopyHash = () => {
    navigator.clipboard.writeText(farmer.blockchainId || '0x71C...a49Bf');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        {/* Top Header Controls */}
        <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-sm">Digital Agricultural Credential Certificate</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-lg transition-colors text-xs flex items-center gap-1 cursor-pointer"
              title="Print Certificate"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Certificate Body (Printable Area) */}
        <div className="p-8 bg-gradient-to-br from-emerald-50/50 via-white to-teal-50/30 border-8 border-emerald-900/10 m-4 rounded-2xl relative">
          {/* Subtle Watermark Badge */}
          <div className="absolute right-6 top-6 opacity-10 pointer-events-none">
            <ShieldCheck className="w-48 h-48 text-[#006c49]" />
          </div>

          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 bg-[#006c49] text-white rounded-2xl shadow-lg mb-2">
              <span className="material-symbols-outlined text-3xl">agriculture</span>
            </div>
            <h2 className="text-2xl font-black text-[#006c49] tracking-tight font-headline">MkulimaVerify</h2>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Official Digital Farmer Identity Credential</p>
          </div>

          <div className="border-y border-emerald-200/60 py-6 my-6 space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <img
                src={farmer.avatar}
                alt={farmer.name}
                className="w-24 h-24 rounded-2xl object-cover ring-4 ring-emerald-500/20 shadow-md"
              />
              <div className="text-center sm:text-left space-y-1">
                <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-[#006c49] px-3 py-1 rounded-full text-xs font-bold mb-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Verified Agricultural Producer
                </div>
                <h3 className="text-2xl font-bold text-slate-900 font-headline">{farmer.name}</h3>
                <p className="text-sm text-slate-600 font-medium">Verification ID: <span className="font-mono text-slate-900 font-bold">{farmer.id}</span></p>
                <p className="text-xs text-slate-500">{farmer.village}, {farmer.district}, {farmer.region}, {farmer.country}</p>
              </div>
            </div>

            {/* Farm Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 bg-white p-4 rounded-xl border border-slate-200/80 shadow-xs text-left">
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Primary Crop</span>
                <span className="text-sm font-bold text-slate-800">{farmer.primaryCrop}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Verified Farm Size</span>
                <span className="text-sm font-bold text-slate-800">{farmer.farmSizeAcres} Acres</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Validation Date</span>
                <span className="text-sm font-bold text-slate-800">{farmer.validationDate}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">GPS Center</span>
                <span className="text-xs font-mono font-bold text-slate-800">{farmer.coordinates.lat.toFixed(4)}°, {farmer.coordinates.lng.toFixed(4)}°</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Verification Bureau</span>
                <span className="text-xs font-bold text-[#006c49]">{farmer.assessor}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase text-slate-400 block">Validity Expiry</span>
                <span className="text-xs font-bold text-emerald-700">{farmer.expires}</span>
              </div>
            </div>

            {/* Blockchain Proof */}
            <div className="bg-slate-900 text-slate-200 p-3 rounded-xl text-xs flex items-center justify-between">
              <div className="truncate">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">On-Chain Cryptographic Proof Hash</span>
                <span className="font-mono text-emerald-400 font-medium truncate block">{farmer.blockchainId}</span>
              </div>
              <button
                onClick={handleCopyHash}
                className="ml-2 p-1.5 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2">
            <div className="flex items-center gap-2">
              <QrCode className="w-10 h-10 text-slate-800" />
              <div>
                <span className="font-bold text-slate-800 block">Scan to Verify</span>
                <span className="text-[10px]">Tamper-Proof Digital Seal</span>
              </div>
            </div>

            <div className="text-right">
              <span className="font-headline font-bold text-slate-900 block">MkulimaVerify Registrar</span>
              <span className="text-[10px] text-slate-500">Regional Agricultural Audit Authority</span>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-200/80 transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => {
              alert(`Certificate for ${farmer.name} downloaded as PDF!`);
            }}
            className="px-5 py-2 rounded-xl text-sm font-semibold bg-[#006c49] text-white hover:bg-[#005236] transition-colors flex items-center gap-2 cursor-pointer shadow-md"
          >
            <Download className="w-4 h-4" />
            Download Official PDF
          </button>
        </div>
      </div>
    </div>
  );
};
