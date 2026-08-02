import React from 'react';
import { Shield, MapPin, Phone, Mail, CheckCircle, ExternalLink } from 'lucide-react';
import { ViewMode } from '../types';

interface FooterProps {
  onNavigate: (view: ViewMode) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#081524] text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-[#10b981] rounded-lg flex items-center justify-center text-[#081524] font-bold">
                <span className="material-symbols-outlined">agriculture</span>
              </div>
              <span className="text-xl font-bold text-white font-headline">MkulimaVerify</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Digital Agricultural Identity & Verification Platform powering transparent trade, verified farm boundaries, and trusted credit scoring for smallholder farmers.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-950/60 p-2.5 rounded-xl border border-emerald-800/40 w-fit">
              <CheckCircle className="w-4 h-4" />
              <span>EU Deforestation Regulation (EUDR) Compliant</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm font-headline">Quick Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors">
                  Home Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('verification')} className="hover:text-emerald-400 transition-colors">
                  Verify Farmer Credentials
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('farmer-dashboard')} className="hover:text-emerald-400 transition-colors">
                  Farmer Self-Service Portal
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('officer-dashboard')} className="hover:text-emerald-400 transition-colors">
                  Field Officer Verification Desk
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('register')} className="hover:text-emerald-400 transition-colors">
                  New Farmer Registration Wizard
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm font-headline">Verification Standards</h4>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Multispectral Satellite Polygon Boundary Audit</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Government National ID Verification</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>On-Chain Cryptographic Proof Hash</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Land Deed & Lease Registry Check</span>
              </li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm font-headline">Regional Verification Bureaus</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>Nyeri District Agricultural Bureau, Kenya</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                <span>Pwani Regional Verification Office, Kibaha, TZ</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+254 (0) 800 720 011</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>verify@mkulima-verify.org</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 MkulimaVerify Digital Agricultural Identity Platform. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Privacy Protocol</span>
            <span className="hover:text-slate-400 cursor-pointer">Terms of Verification</span>
            <span className="hover:text-slate-400 cursor-pointer">EUDR Compliance API</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
