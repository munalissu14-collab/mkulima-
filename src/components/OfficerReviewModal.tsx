import React from 'react';
import { OfficerQueueItem, FarmerRecord } from '../types';
import { X, CheckCircle, AlertTriangle, ShieldCheck, MapPin, FileText, Check, Clock } from 'lucide-react';

interface OfficerReviewModalProps {
  queueItem: OfficerQueueItem;
  farmer: FarmerRecord | undefined;
  onApprove: (farmerId: string) => void;
  onFlag: (farmerId: string) => void;
  onClose: () => void;
}

export const OfficerReviewModal: React.FC<OfficerReviewModalProps> = ({
  queueItem,
  farmer,
  onApprove,
  onFlag,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-slate-950/70 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl shadow-2xl max-w-3xl w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-slate-900 text-white p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <span className="font-semibold text-sm">Officer Verification Audit & Inspection</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Header Info */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-200 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-[#006c49] text-white rounded-2xl flex items-center justify-center text-xl font-bold font-headline shadow-md">
                {queueItem.initials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-bold text-slate-900 font-headline">{queueItem.farmerName}</h3>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                    {queueItem.priority}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Application ID: {queueItem.farmerId}</p>
                <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                  {queueItem.region} • {queueItem.subRegion}
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right text-xs text-slate-500 border-t sm:border-t-0 pt-2 sm:pt-0 w-full sm:w-auto">
              <span className="block text-slate-400 font-semibold uppercase text-[10px]">Submitted Date</span>
              <span className="font-medium text-slate-800">{queueItem.submittedDate}</span>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Map Preview */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                GPS Boundary Satellite Overlay
              </span>
              <div className="relative rounded-2xl overflow-hidden border border-slate-200 h-52 bg-slate-100 group">
                <img
                  src={farmer?.mapImage || 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmu0MBETxjPfSWjQmRLXsyAULO4pM-GA7MXtgYshLps4SxBf9cJC-cT0vm80SiwJstT5dT3WnYYHv-u2_B4vKCIsCMSHveRSZ_uuUi9qqEbSRIp54hlS94D1-RangtynhNlbF7oFnDD5OcX94hVSdzYjP6-AT331ztK62mNjh1CeGolFxGve94ldd3-iAiKqJenIljmXkQSa9azOglM05qz-F6KJLoE8gmel85WNyCTCDOtAH62g'}
                  alt="Farm Satellite Map"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-emerald-950/20"></div>
                <div className="absolute bottom-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] px-3 py-1.5 rounded-xl font-mono">
                  Coordinates: {farmer?.coordinates.lat.toFixed(4) || '-0.4281'}°, {farmer?.coordinates.lng.toFixed(4) || '36.9507'}°
                </div>
              </div>
            </div>

            {/* Farm Specifications */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Farm Specifications
              </span>
              <div className="space-y-2 bg-slate-50 p-4 rounded-2xl border border-slate-200 text-sm">
                <div className="flex justify-between py-1 border-b border-slate-200/80">
                  <span className="text-slate-500">Verified Size:</span>
                  <span className="font-bold text-slate-800">{queueItem.farmSize}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/80">
                  <span className="text-slate-500">Primary Commodity:</span>
                  <span className="font-bold text-slate-800">{queueItem.mainCrop}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-200/80">
                  <span className="text-slate-500">Multispectral EUDR Check:</span>
                  <span className="font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle className="w-3.5 h-3.5" /> Passed Clean
                  </span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-500">Deed Document Verification:</span>
                  <span className="font-bold text-slate-800">2 Attached</span>
                </div>
              </div>
            </div>
          </div>

          {/* Documents Checklist */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Submitted Credentials & Identity Files
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3">
                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="truncate text-xs">
                  <span className="font-bold text-slate-800 block truncate">National Identity Document</span>
                  <span className="text-slate-400">PDF • Verified Valid</span>
                </div>
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-xl flex items-center gap-3">
                <FileText className="w-5 h-5 text-emerald-600 shrink-0" />
                <div className="truncate text-xs">
                  <span className="font-bold text-slate-800 block truncate">Land Ownership Title Deed</span>
                  <span className="text-slate-400">PDF • Survey Boundary Match</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => onFlag(queueItem.farmerId)}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-amber-300 text-amber-800 bg-amber-50 hover:bg-amber-100 font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <AlertTriangle className="w-4 h-4 text-amber-600" />
            Flag for Physical Field Visit
          </button>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-200/80 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={() => onApprove(queueItem.farmerId)}
              className="px-5 py-2.5 rounded-xl bg-[#006c49] text-white hover:bg-[#005236] font-semibold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-md"
            >
              <Check className="w-4 h-4" />
              Approve Verification & Issue Credentials
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
