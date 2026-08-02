import React, { useState } from 'react';
import { OfficerQueueItem, FarmerRecord, FieldVisit } from '../types';
import { OfficerReviewModal } from '../components/OfficerReviewModal';
import { 
  Briefcase, 
  Search, 
  Filter, 
  MapPin, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Calendar, 
  Eye, 
  UserCheck, 
  ChevronRight,
  ShieldAlert,
  Compass,
  ArrowRight
} from 'lucide-react';

interface OfficerDashboardViewProps {
  queue: OfficerQueueItem[];
  farmers: FarmerRecord[];
  fieldVisits: FieldVisit[];
  onApproveFarmer: (farmerId: string) => void;
  onFlagFarmer: (farmerId: string) => void;
}

export const OfficerDashboardView: React.FC<OfficerDashboardViewProps> = ({
  queue,
  farmers,
  fieldVisits,
  onApproveFarmer,
  onFlagFarmer,
}) => {
  const [regionFilter, setRegionFilter] = useState('All');
  const [selectedQueueItem, setSelectedQueueItem] = useState<OfficerQueueItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredQueue = queue.filter((item) => {
    const matchesRegion = regionFilter === 'All' || item.region.toLowerCase().includes(regionFilter.toLowerCase());
    const matchesSearch =
      item.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.farmerId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesRegion && matchesSearch;
  });

  const selectedFarmerRecord = selectedQueueItem
    ? farmers.find((f) => f.id === selectedQueueItem.farmerId)
    : undefined;

  return (
    <div className="space-y-8 pb-16">
      {/* Officer Header */}
      <div className="bg-slate-900 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-slate-800">
        <div className="flex items-center gap-4">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsI6S2HtUCJB3D68wB-L7GWoRzpyenYIzM0KBRCR7fsvqAcMjF_7JY29pO5gI-e6KMYvPcChiz5iIw6T1VoebZGGoEHGD7kAscD6ed3brnO4ZKuxJUb70bBnDTlc43n-VCJwxSgZQvIuR9o5P8T6tgkciUvyDFGq2TEXwqSE1rzrTlXZdcUwnOFTcJjrXIHmswNffjmygUEBBJr8Zj6MJR0KO4_j8t4EE7xfF3IRvieZp9Ndyg-Q"
            alt="Officer Mwangi"
            className="w-16 h-16 rounded-2xl object-cover ring-4 ring-emerald-500/20 shadow-md shrink-0"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-400 uppercase tracking-widest">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Field Inspection Bureau</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold font-headline">Officer K. Mwangi</h1>
            <p className="text-xs text-slate-400">Nyeri District & Rift Valley Verification Officer</p>
          </div>
        </div>

        {/* Quick Officer Stats */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="px-4 py-2.5 bg-slate-800 rounded-xl border border-slate-700 text-center">
            <span className="text-xs text-slate-400 font-semibold block">Pending Queue</span>
            <span className="text-xl font-bold text-amber-400 font-headline">{queue.length}</span>
          </div>
          <div className="px-4 py-2.5 bg-slate-800 rounded-xl border border-slate-700 text-center">
            <span className="text-xs text-slate-400 font-semibold block">Approved Total</span>
            <span className="text-xl font-bold text-emerald-400 font-headline">450</span>
          </div>
        </div>
      </div>

      {/* Main Content Grid: Queue Table + Today's Visits */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Verification Queue Table */}
        <div className="lg:col-span-8 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-headline">Pending Verification Queue</h3>
              <p className="text-xs text-slate-500">Review submitted farmer documents and satellite GPS boundaries</p>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <div className="relative w-full sm:w-48">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search Queue..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <select
                value={regionFilter}
                onChange={(e) => setRegionFilter(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer focus:outline-none"
              >
                <option value="All">All Regions</option>
                <option value="Central">Central Kenya</option>
                <option value="Rift Valley">Rift Valley</option>
                <option value="Pwani">Pwani (Tanzania)</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80 text-slate-500 uppercase font-bold text-[10px] tracking-wider">
                  <th className="p-3 pl-4 rounded-l-xl">Farmer & ID</th>
                  <th className="p-3">Location</th>
                  <th className="p-3">Farm Specs</th>
                  <th className="p-3">Priority</th>
                  <th className="p-3 text-right pr-4 rounded-r-xl">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredQueue.length > 0 ? (
                  filteredQueue.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="p-3 pl-4">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-xl bg-[#006c49] text-white flex items-center justify-center font-bold text-xs font-headline">
                            {item.initials}
                          </div>
                          <div>
                            <span className="font-bold text-slate-900 text-sm block font-headline">{item.farmerName}</span>
                            <span className="font-mono text-[11px] text-slate-400">{item.farmerId}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="font-semibold text-slate-800 block">{item.region}</span>
                        <span className="text-slate-400 text-[11px]">{item.subRegion}</span>
                      </td>
                      <td className="p-3">
                        <span className="font-bold text-slate-800 block">{item.farmSize}</span>
                        <span className="text-slate-500 text-[11px]">{item.mainCrop}</span>
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            item.priority === 'High Priority'
                              ? 'bg-amber-100 text-amber-800 border border-amber-200'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {item.priority}
                        </span>
                      </td>
                      <td className="p-3 text-right pr-4">
                        <button
                          onClick={() => setSelectedQueueItem(item)}
                          className="px-3.5 py-1.5 bg-[#006c49] text-white hover:bg-[#005236] rounded-xl font-bold text-xs transition-colors inline-flex items-center gap-1 cursor-pointer shadow-xs"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Review</span>
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="p-8 text-center text-slate-400">
                      No pending applications matching criteria.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Right Column: Today's Scheduled Field Visits */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-slate-900 text-base font-headline flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" />
                Today's Field Visits
              </h3>
              <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                {fieldVisits.length} Visits
              </span>
            </div>

            <div className="space-y-4">
              {fieldVisits.map((visit) => (
                <div key={visit.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-sm font-headline">{visit.title}</span>
                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md">
                      {visit.priorityTag}
                    </span>
                  </div>

                  <div className="relative h-28 rounded-xl overflow-hidden border border-slate-200">
                    <img src={visit.mapImage} alt={visit.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-slate-950/20"></div>
                    <div className="absolute bottom-2 left-2 bg-slate-900/80 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-md font-mono">
                      {visit.gpsCoords}
                    </div>
                  </div>

                  <div className="text-xs text-slate-600 space-y-1">
                    <p className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{visit.time} • {visit.location}</span>
                    </p>
                    <p className="text-[11px] text-slate-500 italic">{visit.notes}</p>
                  </div>

                  <button
                    onClick={() => alert(`Starting GPS Turn-by-Turn Navigation to ${visit.location}`)}
                    className="w-full py-2 bg-[#006c49] text-white hover:bg-[#005236] rounded-xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>Navigate to Field Coordinates</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Officer Review Dialog */}
      {selectedQueueItem && (
        <OfficerReviewModal
          queueItem={selectedQueueItem}
          farmer={selectedFarmerRecord}
          onApprove={(farmerId) => {
            onApproveFarmer(farmerId);
            setSelectedQueueItem(null);
          }}
          onFlag={(farmerId) => {
            onFlagFarmer(farmerId);
            setSelectedQueueItem(null);
          }}
          onClose={() => setSelectedQueueItem(null)}
        />
      )}
    </div>
  );
};
