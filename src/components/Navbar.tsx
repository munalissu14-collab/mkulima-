import React from 'react';
import { ViewMode } from '../types';
import { 
  Shield, 
  Search, 
  User, 
  UserCheck, 
  Briefcase, 
  UserPlus, 
  Home, 
  QrCode,
  Sparkles
} from 'lucide-react';

interface NavbarProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onOpenQrScanner: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, onOpenQrScanner }) => {
  return (
    <nav className="bg-[#f8f9ff]/90 backdrop-blur-xl border-b border-white/20 shadow-xs sticky top-0 z-50 h-20 transition-all">
      <div className="flex justify-between items-center w-full px-4 md:px-8 max-w-7xl mx-auto h-full">
        {/* Brand Logo */}
        <button 
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group cursor-pointer text-left focus:outline-none"
        >
          <div className="w-10 h-10 bg-[#006c49] rounded-xl flex items-center justify-center text-white shadow-md shadow-[#006c49]/20 group-hover:scale-105 transition-transform">
            <span className="material-symbols-outlined text-2xl">agriculture</span>
          </div>
          <div>
            <span className="text-2xl font-extrabold text-[#006c49] tracking-tight block font-headline leading-none">
              MkulimaVerify
            </span>
            <span className="text-[11px] font-semibold tracking-wider text-[#6c7a71] uppercase block mt-1">
              Verification Portal
            </span>
          </div>
        </button>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-1 bg-white/70 p-1.5 rounded-2xl border border-slate-200/60 shadow-xs">
          <button
            onClick={() => onNavigate('home')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              currentView === 'home'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'text-[#3c4a42] hover:text-[#006c49] hover:bg-slate-100/80'
            }`}
          >
            <Home className="w-4 h-4" />
            Home
          </button>

          <button
            onClick={() => onNavigate('verification')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              currentView === 'verification'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'text-[#3c4a42] hover:text-[#006c49] hover:bg-slate-100/80'
            }`}
          >
            <Search className="w-4 h-4" />
            Verify Farmer
          </button>

          <button
            onClick={() => onNavigate('farmer-dashboard')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              currentView === 'farmer-dashboard'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'text-[#3c4a42] hover:text-[#006c49] hover:bg-slate-100/80'
            }`}
          >
            <User className="w-4 h-4" />
            Farmer Portal
          </button>

          <button
            onClick={() => onNavigate('officer-dashboard')}
            className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all flex items-center gap-2 ${
              currentView === 'officer-dashboard'
                ? 'bg-[#006c49] text-white shadow-sm'
                : 'text-[#3c4a42] hover:text-[#006c49] hover:bg-slate-100/80'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            Officer Portal
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenQrScanner}
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#006c49] bg-emerald-50 rounded-xl hover:bg-emerald-100 border border-emerald-200/60 transition-all cursor-pointer"
            title="Scan Farmer QR Code"
          >
            <QrCode className="w-4 h-4 text-[#006c49]" />
            <span>QR Scan</span>
          </button>

          <button
            onClick={() => onNavigate('register')}
            className={`px-4 py-2.5 rounded-xl font-semibold text-xs transition-all flex items-center gap-2 cursor-pointer ${
              currentView === 'register'
                ? 'bg-[#10b981] text-[#00422b] shadow-md ring-2 ring-[#006c49]'
                : 'bg-[#006c49] text-white hover:bg-[#005236] shadow-sm hover:shadow-md active:scale-95'
            }`}
          >
            <UserPlus className="w-4 h-4" />
            <span>Register Farmer</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
