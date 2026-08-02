import React, { useState } from 'react';
import { FarmerRecord } from '../types';
import { 
  Search, 
  QrCode, 
  ShieldCheck, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Award, 
  Download, 
  History, 
  ExternalLink,
  ChevronRight,
  Clock,
  Sparkles,
  FileCheck,
  AlertCircle
} from 'lucide-react';

interface VerificationViewProps {
  farmers: FarmerRecord[];
  selectedFarmerId: string;
  onSelectFarmer: (farmerId: string) => void;
  onOpenCertificate: (farmer: FarmerRecord) => void;
  onOpenQrScanner: () => void;
}

export const VerificationView: React.FC<VerificationViewProps> = ({
  farmers,
  selectedFarmerId,
  onSelectFarmer,
  onOpenCertificate,
  onOpenQrScanner,
}) => {
  const [searchInput, setSearchInput] = useState(selectedFarmerId || 'MKV-TZ-2026-001245');
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Find farmer matching search or fallback to first
  const currentFarmer = farmers.find(
    (f) => f.id.toLowerCase() === searchInput.trim().toLowerCase() || f.name.toLowerCase().includes(searchInput.trim().toLowerCase())
  ) || farmers.find((f) => f.id === selectedFarmerId) || farmers[0];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentFarmer) {
      onSelectFarmer(currentFarmer.id);
    }
  };

  const sampleIds = [
    { id: 'MKV-TZ-2026-001245', name: 'Juma Hassan (Tanzania)' },
    { id: 'MKV-KE-2026-008923', name: 'John Doe (Kenya)' },
    { id: 'MKV-KE-2026-008924', name: 'Sarah Mutua (Kenya)' },
    { id: 'MKV-TZ-2026-004412', name: 'Amina Said (Tanzania)' },
  ];

  return (
    <div className="space-y-10 pb-16">
      {/* Hero Search Banner */}
      <section className="bg-gradient-to-b from-[#081829] via-[#0b2238] to-[#081829] text-white py-14 px-4 rounded-3xl shadow-xl relative overflow-hidden">
        {/* Glow Effects */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-3xl mx-auto text-center space-y-6 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-bold text-xs">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Public Agricultural Credential Verification Portal</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black font-headline tracking-tight">
            Verify Farmer Identity & Farm Boundaries
          </h1>

          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Search by Farmer Verification ID, Full Name, or Scan QR Code to inspect certified GPS plot boundaries, crop audits, and cryptographic proofs.
          </p>

          {/* Search Box */}
          <form onSubmit={handleSearchSubmit} className="relative max-w-2xl mx-auto pt-2">
            <div className="flex flex-col sm:flex-row items-center gap-2 bg-white/10 backdrop-blur-md p-2 rounded-2xl border border-white/20 shadow-2xl">
              <div className="flex items-center gap-3 px-3 w-full">
                <Search className="w-5 h-5 text-emerald-400 shrink-0" />
                <input
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Enter Verification ID e.g. MKV-TZ-2026-001245 or Name"
                  className="w-full bg-transparent text-white placeholder-slate-400 text-sm font-medium focus:outline-none py-2"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={onOpenQrScanner}
                  className="px-4 py-3 bg-white/20 hover:bg-white/30 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shrink-0 w-full sm:w-auto"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Scan QR</span>
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 bg-[#10b981] hover:bg-emerald-400 text-[#003823] rounded-xl text-xs font-bold transition-all cursor-pointer shadow-md shrink-0 w-full sm:w-auto"
                >
                  Verify Now
                </button>
              </div>
            </div>
          </form>

          {/* Quick Preset Pills */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Try sample IDs:</span>
            {sampleIds.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setSearchInput(item.id);
                  onSelectFarmer(item.id);
                }}
                className={`px-3 py-1 rounded-full border transition-all cursor-pointer ${
                  currentFarmer.id === item.id
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300 font-bold'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 text-slate-300'
                }`}
              >
                {item.id} ({item.name.split(' ')[0]})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Verification Card */}
      {currentFarmer ? (
        <section className="bg-white rounded-3xl border border-slate-200/80 shadow-xl overflow-hidden">
          {/* Status Header Bar */}
          <div className="bg-emerald-800 text-white p-4 px-6 md:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs text-emerald-200 uppercase tracking-widest font-bold block">Verification Status</span>
                <span className="text-lg font-bold font-headline flex items-center gap-2">
                  Official Credentials Active & Validated
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                onClick={() => setShowHistoryModal(true)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <History className="w-4 h-4" />
                <span>Audit Trail ({currentFarmer.history.length})</span>
              </button>

              <button
                onClick={() => onOpenCertificate(currentFarmer)}
                className="px-4 py-2 bg-[#10b981] hover:bg-emerald-400 text-[#003823] font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Download className="w-4 h-4" />
                <span>Download Credential</span>
              </button>
            </div>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Farmer Bio & Verification Badge */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-start gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <img
                  src={currentFarmer.avatar}
                  alt={currentFarmer.name}
                  className="w-20 h-20 rounded-2xl object-cover ring-4 ring-emerald-500/20 shadow-md shrink-0"
                />
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1 bg-emerald-100 text-[#006c49] px-2.5 py-0.5 rounded-full text-[11px] font-bold">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified Agricultural Producer
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 font-headline">{currentFarmer.name}</h2>
                  <p className="text-xs text-slate-500 font-mono font-bold">ID: {currentFarmer.id}</p>
                  <p className="text-xs text-slate-600 font-medium flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                    {currentFarmer.village}, {currentFarmer.district}, {currentFarmer.region}, {currentFarmer.country}
                  </p>
                </div>
              </div>

              {/* Verified Details Grid */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Primary Crop</span>
                  <span className="text-sm font-bold text-slate-800">{currentFarmer.primaryCrop}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Verified Farm Size</span>
                  <span className="text-sm font-bold text-slate-800">{currentFarmer.farmSizeAcres} Acres</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Validation Date</span>
                  <span className="text-sm font-bold text-slate-800">{currentFarmer.validationDate}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-slate-400 font-bold uppercase text-[10px] block">Assessor Bureau</span>
                  <span className="text-xs font-bold text-[#006c49]">{currentFarmer.assessor}</span>
                </div>
              </div>

              {/* Cryptographic Proof Hash */}
              <div className="bg-slate-900 text-white p-4 rounded-2xl space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 uppercase font-bold text-[10px]">Blockchain Proof Hash</span>
                  <span className="text-emerald-400 text-[10px] font-bold">Cryptographically Sealed</span>
                </div>
                <p className="font-mono text-emerald-400 text-xs truncate bg-slate-950 p-2.5 rounded-xl border border-slate-800">
                  {currentFarmer.blockchainId}
                </p>
              </div>
            </div>

            {/* Right Column: Satellite Farm Map & Polygon Boundary */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-900 text-sm font-headline flex items-center gap-2">
                  <span className="material-symbols-outlined text-emerald-600">map</span>
                  Audited Satellite GPS Polygon Boundary
                </h3>
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  GPS: {currentFarmer.coordinates.lat.toFixed(4)}°, {currentFarmer.coordinates.lng.toFixed(4)}°
                </span>
              </div>

              <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-72 shadow-inner group">
                <img
                  src={currentFarmer.mapImage}
                  alt="Satellite Farm Map"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-emerald-950/10 pointer-events-none"></div>

                {/* Overlaid GPS Badge */}
                <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white p-3 rounded-xl text-xs space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span className="font-bold">Multispectral EUDR Polygon #PWN-0824</span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    Deforestation Audit: <span className="text-emerald-400 font-bold">Passed 0% Tree Clearing</span>
                  </p>
                </div>
              </div>

              {/* Supporting Credentials Files */}
              <div className="space-y-2 pt-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                  Verified On-File Credentials ({currentFarmer.documents.length})
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {currentFarmer.documents.map((doc) => (
                    <div key={doc.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                      <FileCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                      <div className="truncate text-xs">
                        <span className="font-bold text-slate-800 block truncate">{doc.title}</span>
                        <span className="text-slate-400">{doc.fileName} • {doc.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : (
        <div className="bg-white p-12 rounded-3xl text-center space-y-4 max-w-lg mx-auto border border-slate-200">
          <AlertCircle className="w-12 h-12 text-amber-500 mx-auto" />
          <h3 className="text-xl font-bold font-headline">No Farmer Found</h3>
          <p className="text-slate-500 text-sm">
            We couldn't locate a farmer matching search query "{searchInput}". Try searching with one of the sample IDs above.
          </p>
        </div>
      )}

      {/* History Drawer Modal */}
      {showHistoryModal && currentFarmer && (
        <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-xl w-full p-6 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-bold text-lg font-headline text-slate-900">Verification History & Audit Trail</h3>
              <button
                onClick={() => setShowHistoryModal(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
              {currentFarmer.history.map((item) => (
                <div key={item.id} className="flex gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-200 text-xs">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-[#006c49] flex items-center justify-center font-bold shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.action}</h4>
                    <p className="text-slate-600 mt-0.5">{item.details}</p>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">{item.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowHistoryModal(false)}
              className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-xs font-bold hover:bg-slate-800"
            >
              Close Trail
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
