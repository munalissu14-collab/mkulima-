import React from 'react';
import { ViewMode } from '../types';
import { 
  ShieldCheck, 
  Search, 
  UserPlus, 
  CheckCircle2, 
  MapPin, 
  Lock, 
  FileCheck2, 
  Building2, 
  QrCode, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Award,
  Globe2
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (view: ViewMode) => void;
  onSelectFarmerToVerify: (farmerId: string) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onSelectFarmerToVerify }) => {
  return (
    <div className="space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative pt-12 md:pt-20 overflow-hidden hero-gradient">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Text */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100/80 border border-emerald-200 text-[#006c49] font-bold text-xs shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>EUDR Compliant Digital Agriculture Protocol</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black text-[#0b1c30] tracking-tight font-headline leading-[1.1]">
              Know Your Farmer. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#006c49] via-emerald-600 to-teal-700">
                Trust Their Farm.
              </span>
            </h1>

            <p className="text-lg text-slate-600 max-w-2xl font-normal leading-relaxed">
              MkulimaVerify bridges the trust gap in agricultural supply chains through multispectral satellite GPS farm mapping, on-chain cryptographic proofs, and official farmer identity credentials.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <button
                onClick={() => onNavigate('register')}
                className="w-full sm:w-auto px-8 py-4 bg-[#006c49] text-white hover:bg-[#005236] rounded-2xl font-bold text-base shadow-lg shadow-[#006c49]/25 hover:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2 group"
              >
                <UserPlus className="w-5 h-5" />
                <span>Register as Farmer</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => onNavigate('verification')}
                className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-[#0b1c30] rounded-2xl font-bold text-base border border-slate-200/80 shadow-md hover:shadow-lg transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <Search className="w-5 h-5 text-[#006c49]" />
                <span>Verify a Farmer ID</span>
              </button>
            </div>

            {/* Quick Stat Highlights */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/60 text-left">
              <div>
                <span className="text-2xl font-black text-[#006c49] font-headline block">14,200+</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Farms Mapped</span>
              </div>
              <div>
                <span className="text-2xl font-black text-[#006c49] font-headline block">99.8%</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Boundary Precision</span>
              </div>
              <div>
                <span className="text-2xl font-black text-[#006c49] font-headline block">$120M+</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">Verified Trade</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Card (Floating Glass Profile) */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Background Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>

              {/* Main Profile Showcase Card */}
              <div className="relative bg-white/90 backdrop-blur-xl p-6 rounded-3xl border border-white/60 shadow-2xl space-y-5 animate-float">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping"></span>
                    <span className="text-xs font-extrabold uppercase text-emerald-700 tracking-wider">Live Verified Identity</span>
                  </div>
                  <span className="px-3 py-1 bg-emerald-100 text-[#006c49] text-xs font-bold rounded-full border border-emerald-200">
                    Active Credentials
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnDlyNqoNrXvJoZQ3eYwRT9nyrSY2vhnddm3MNOItOk5TH0BAHljk7HxIYpL1JYr3G8kFky4eaFdNYxpNUE1eD0dyJOuzOCQTr5JOfHleKBy1qN0VpLbZZqF9s-KyFoPkII10i6s-kpEXIzbwd0XgDwjEgGCyxIbLgsFLvhpArbT4C6au1CCCdJgXLrdh3nG5u94du88gn1LqAh_vLwW8wF2vuxnC_cvvo_8ecw1V0YySh2YOlMQ"
                    alt="Juma Hassan"
                    className="w-16 h-16 rounded-2xl object-cover ring-4 ring-emerald-500/20 shadow-md"
                  />
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 font-headline">Juma Hassan</h3>
                    <p className="text-xs font-mono text-slate-500 font-semibold">ID: MKV-TZ-2026-001245</p>
                    <p className="text-xs text-emerald-800 font-medium flex items-center gap-1 mt-1">
                      <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                      Pwani District, Tanzania
                    </p>
                  </div>
                </div>

                {/* Satellite Farm Snippet */}
                <div className="relative h-36 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmu0MBETxjPfSWjQmRLXsyAULO4pM-GA7MXtgYshLps4SxBf9cJC-cT0vm80SiwJstT5dT3WnYYHv-u2_B4vKCIsCMSHveRSZ_uuUi9qqEbSRIp54hlS94D1-RangtynhNlbF7oFnDD5OcX94hVSdzYjP6-AT331ztK62mNjh1CeGolFxGve94ldd3-iAiKqJenIljmXkQSa9azOglM05qz-F6KJLoE8gmel85WNyCTCDOtAH62g"
                    alt="GPS Satellite Boundary"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                    <span className="font-mono bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-lg">
                      3.5 Acres • Maize
                    </span>
                    <span className="bg-emerald-500/90 text-slate-950 font-bold px-2.5 py-1 rounded-lg">
                      GPS Validated
                    </span>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => {
                      onSelectFarmerToVerify('MKV-TZ-2026-001245');
                      onNavigate('verification');
                    }}
                    className="w-full py-2.5 bg-[#006c49] text-white hover:bg-[#005236] rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                  >
                    <span>View Public Certificate & Proof</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bento Grid: Uncompromising Verification Standards */}
      <section className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#006c49]">Uncompromising Trust Architecture</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-headline">
            Built for Global Buyers, Lenders & Co-ops
          </h2>
          <p className="text-slate-600 text-sm">
            Four foundational pillars that transform raw agricultural data into bankable, EUDR-compliant digital credentials.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1 */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-[#006c49] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-headline">Verified Identity</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Biometric National ID verification coupled with regional agricultural bureau endorsement prevents identity fraud and duplicate farmer registrations.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-teal-100 text-teal-800 flex items-center justify-center">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-headline">Multispectral GPS Mapping</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Field polygon boundary mapping audited against high-resolution Sentinel satellite imagery to confirm crop coverage and deforestation compliance.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-md transition-shadow space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 font-headline">Immutable On-Chain Hashes</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every issued certificate produces a cryptographic hash stored on-chain, rendering records tamper-proof for international export audits.
            </p>
          </div>
        </div>
      </section>

      {/* 4-Step Process Section */}
      <section className="bg-slate-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Streamlined Verification Protocol</span>
            <h2 className="text-3xl md:text-4xl font-extrabold font-headline">Seamless Path to Verified Status</h2>
            <p className="text-slate-400 text-sm">How farmers transition from unverified producers to globally trusted exporters in under 48 hours.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-3 relative">
              <span className="text-4xl font-black text-emerald-500/30 font-headline block">01</span>
              <h4 className="text-lg font-bold text-white font-headline">Registration Wizard</h4>
              <p className="text-xs text-slate-400">Farmer or field agent submits personal identity, land deeds, and primary crop details.</p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-3 relative">
              <span className="text-4xl font-black text-emerald-500/30 font-headline block">02</span>
              <h4 className="text-lg font-bold text-white font-headline">GPS Boundary Draw</h4>
              <p className="text-xs text-slate-400">Interactive polygon mapping sets exact acreage and GPS coordinates on satellite maps.</p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-3 relative">
              <span className="text-4xl font-black text-emerald-500/30 font-headline block">03</span>
              <h4 className="text-lg font-bold text-white font-headline">Field Officer Review</h4>
              <p className="text-xs text-slate-400">District officer cross-references land tenure and completes physical audit if required.</p>
            </div>

            <div className="bg-slate-800/60 p-6 rounded-2xl border border-slate-700 space-y-3 relative">
              <span className="text-4xl font-black text-emerald-500/30 font-headline block">04</span>
              <h4 className="text-lg font-bold text-white font-headline">Credential Issue</h4>
              <p className="text-xs text-slate-400">QR-enabled digital farmer card and cryptographic certificate generated instantly.</p>
            </div>
          </div>

          <div className="text-center pt-4">
            <button
              onClick={() => onNavigate('register')}
              className="px-8 py-3.5 bg-[#10b981] text-[#003823] hover:bg-emerald-400 font-bold text-sm rounded-xl transition-colors cursor-pointer shadow-lg"
            >
              Start New Registration Now
            </button>
          </div>
        </div>
      </section>

      {/* Featured Test Farmers Banner */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div>
            <h3 className="text-2xl font-bold text-slate-900 font-headline">Try Public Verification Search</h3>
            <p className="text-xs text-slate-500">Test the verification portal with these active registered producers</p>
          </div>
          <button
            onClick={() => onNavigate('verification')}
            className="text-xs font-bold text-[#006c49] hover:underline flex items-center gap-1 cursor-pointer"
          >
            <span>Open Search Portal</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { id: 'MKV-TZ-2026-001245', name: 'Juma Hassan', crop: 'Maize & Cashew', location: 'Pwani, Tanzania', size: '3.5 Acres' },
            { id: 'MKV-KE-2026-008923', name: 'John Doe', crop: 'Coffee', location: 'Nyeri, Kenya', size: '5.2 Acres' },
            { id: 'MKV-KE-2026-008924', name: 'Sarah Mutua', crop: 'Arabica Coffee', location: 'Nakuru, Kenya', size: '8.0 Acres' },
            { id: 'MKV-TZ-2026-004412', name: 'Amina Said', crop: 'Horticulture', location: 'Arusha, Tanzania', size: '6.2 Acres' },
          ].map((item) => (
            <div
              key={item.id}
              onClick={() => {
                onSelectFarmerToVerify(item.id);
                onNavigate('verification');
              }}
              className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-md">
                  {item.id}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <h4 className="font-bold text-slate-900 group-hover:text-[#006c49] transition-colors">{item.name}</h4>
              <div className="text-xs text-slate-500 space-y-0.5">
                <p>{item.crop} • {item.size}</p>
                <p className="text-[11px] text-slate-400">{item.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
