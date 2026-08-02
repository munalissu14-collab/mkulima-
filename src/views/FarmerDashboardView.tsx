import React, { useState } from 'react';
import { FarmerRecord, ViewMode } from '../types';
import { 
  CheckCircle2, 
  MapPin, 
  FileText, 
  Upload, 
  Sparkles, 
  Award, 
  ArrowUpRight, 
  Calendar, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  TrendingUp,
  Download
} from 'lucide-react';

interface FarmerDashboardViewProps {
  farmer: FarmerRecord;
  onNavigate: (view: ViewMode) => void;
  onOpenCertificate: (farmer: FarmerRecord) => void;
}

export const FarmerDashboardView: React.FC<FarmerDashboardViewProps> = ({
  farmer,
  onNavigate,
  onOpenCertificate,
}) => {
  const [grantApplied, setGrantApplied] = useState(false);

  return (
    <div className="space-y-8 pb-16">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-[#006c49] via-emerald-800 to-teal-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex items-center gap-5 relative z-10">
          <img
            src={farmer.avatar}
            alt={farmer.name}
            className="w-20 h-20 rounded-2xl object-cover ring-4 ring-emerald-400/30 shadow-lg shrink-0"
          />
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-0.5 rounded-full text-xs font-bold border border-emerald-400/30">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Verified Producer Status</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-black font-headline tracking-tight">
              Welcome back, {farmer.name}!
            </h1>
            <p className="text-xs text-emerald-100 font-medium">
              Farmer ID: <span className="font-mono font-bold text-white">{farmer.id}</span> • {farmer.district}, {farmer.region}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10 w-full md:w-auto">
          <button
            onClick={() => onOpenCertificate(farmer)}
            className="w-full md:w-auto px-5 py-3 bg-[#10b981] hover:bg-emerald-400 text-[#003823] rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            <Award className="w-4 h-4" />
            <span>Digital ID Card</span>
          </button>
        </div>
      </div>

      {/* Quick Stats Bento Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Verification Status</span>
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-[#006c49] font-headline block">Verified Active</span>
          <p className="text-xs text-slate-500">Valid until {farmer.expires}</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Verified Land Area</span>
            <span className="material-symbols-outlined text-emerald-600">crop_free</span>
          </div>
          <span className="text-2xl font-black text-slate-900 font-headline block">{farmer.farmSizeAcres} Acres</span>
          <p className="text-xs text-slate-500">GPS Polygon #PWN-0824</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Documents Approved</span>
            <FileText className="w-5 h-5 text-emerald-600" />
          </div>
          <span className="text-2xl font-black text-slate-900 font-headline block">{farmer.documents.length} / {farmer.documents.length} Files</span>
          <p className="text-xs text-emerald-700 font-medium">100% Audit Compliant</p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs space-y-2">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-bold uppercase tracking-wider">Primary Commodity</span>
            <span className="material-symbols-outlined text-emerald-600">agriculture</span>
          </div>
          <span className="text-2xl font-black text-slate-900 font-headline block">{farmer.primaryCrop}</span>
          <p className="text-xs text-slate-500">Secondary: {farmer.secondaryCrops.join(', ')}</p>
        </div>
      </div>

      {/* Main Grid: Farm Map + Activity Timeline */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Farm Location & Map Boundary */}
        <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900 text-lg font-headline">My Farm GPS Satellite Boundary</h3>
              <p className="text-xs text-slate-500">Registered plot coordinates in {farmer.district}, {farmer.region}</p>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-200">
              GPS: {farmer.coordinates.lat.toFixed(4)}°, {farmer.coordinates.lng.toFixed(4)}°
            </span>
          </div>

          <div className="relative h-64 rounded-2xl overflow-hidden border border-slate-200 shadow-inner group">
            <img
              src={farmer.mapImage}
              alt="Farm Map"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-emerald-950/10 pointer-events-none"></div>

            <div className="absolute bottom-4 left-4 bg-slate-900/85 backdrop-blur-md text-white p-3 rounded-xl text-xs space-y-1">
              <span className="font-bold text-emerald-400 block">Plot #PWN-0824 Verified Boundary</span>
              <span className="text-[11px] text-slate-300">Total Surveyed: {farmer.farmSizeAcres} Acres • Main Crop: {farmer.primaryCrop}</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              onClick={() => alert("Upload dialog opened: Add new land lease or soil certificate")}
              className="p-3 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 rounded-xl text-left transition-all cursor-pointer group"
            >
              <Upload className="w-5 h-5 text-emerald-600 mb-1 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs text-slate-900 block">Upload New Document</span>
              <span className="text-[10px] text-slate-500">Add land deeds or soil test results</span>
            </button>

            <button
              onClick={() => onNavigate('verification')}
              className="p-3 bg-slate-50 hover:bg-emerald-50/50 border border-slate-200 hover:border-emerald-300 rounded-xl text-left transition-all cursor-pointer group"
            >
              <ShieldCheck className="w-5 h-5 text-emerald-600 mb-1 group-hover:scale-110 transition-transform" />
              <span className="font-bold text-xs text-slate-900 block">Share Public Certificate</span>
              <span className="text-[10px] text-slate-500">Generate QR link for buyers</span>
            </button>
          </div>
        </div>

        {/* Right Column: Growth Opportunity + Activity Timeline */}
        <div className="lg:col-span-5 space-y-6">
          {/* Grant Opportunity Card */}
          <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white p-6 rounded-3xl space-y-4 shadow-xl relative overflow-hidden border border-slate-700">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Recommended For You
              </span>
            </div>
            <h3 className="text-xl font-bold font-headline">Cashew & Maize Modernization Grant</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Verified farmers in {farmer.region} qualify for up to $2,500 in subsidized solar irrigation pumps and certified seed packages.
            </p>

            <button
              onClick={() => setGrantApplied(true)}
              disabled={grantApplied}
              className={`w-full py-3 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                grantApplied
                  ? 'bg-emerald-500 text-slate-950 font-black'
                  : 'bg-[#10b981] hover:bg-emerald-400 text-[#003823]'
              }`}
            >
              {grantApplied ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Grant Application Pre-Approved!</span>
                </>
              ) : (
                <>
                  <span>Apply with Verified Credential</span>
                  <ArrowUpRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-base font-headline">Recent Account Activity</h3>
            <div className="space-y-4">
              {farmer.history.map((item) => (
                <div key={item.id} className="flex gap-3 text-xs pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                  <div>
                    <h4 className="font-bold text-slate-900">{item.action}</h4>
                    <p className="text-slate-500 mt-0.5">{item.details}</p>
                    <span className="text-[10px] text-slate-400 font-mono mt-1 block">{item.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
