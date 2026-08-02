import React, { useState } from 'react';
import { ViewMode, RegistrationFormData, FarmerRecord } from '../types';
import { 
  User, 
  MapPin, 
  FileText, 
  Upload, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  Plus, 
  Trash2, 
  RotateCcw,
  Check
} from 'lucide-react';

interface RegistrationWizardViewProps {
  onRegisterSuccess: (newFarmer: FarmerRecord) => void;
  onNavigate: (view: ViewMode) => void;
}

export const RegistrationWizardView: React.FC<RegistrationWizardViewProps> = ({
  onRegisterSuccess,
  onNavigate,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<RegistrationFormData>({
    fullName: 'Grace Wambui',
    phone: '+254 711 889 001',
    dob: '1988-05-14',
    gender: 'Female',
    region: 'Central Kenya',
    district: 'Nyeri',
    ward: 'Mukurwe-ini',
    village: 'Gakindu',
    farmName: 'Mukurwe-ini Coffee Estates',
    farmSizeAcres: 4.2,
    ownershipType: 'Ancestral Title Deed',
    mainCrop: 'Arabica Coffee',
    experienceYears: 12,
    secondaryCrops: 'Macadamia, Bananas',
    boundaryPoints: [
      { lat: -0.4281, lng: 36.9507 },
      { lat: -0.4295, lng: 36.9520 },
      { lat: -0.4310, lng: 36.9495 },
      { lat: -0.4290, lng: 36.9480 },
    ],
    calculatedAreaAcres: 4.2,
    uploadedFiles: [
      { name: 'National_ID_Grace_Wambui.pdf', size: '1.2 MB', type: 'National ID' },
      { name: 'Title_Deed_Mukurweini_Plot402.pdf', size: '3.8 MB', type: 'Land Deed' },
    ],
    declarationAgreed: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedFarmerId, setGeneratedFarmerId] = useState<string | null>(null);

  const steps = [
    { num: 1, label: 'Personal Info' },
    { num: 2, label: 'Farm Data' },
    { num: 3, label: 'GPS Polygon Mapping' },
    { num: 4, label: 'Document Upload' },
    { num: 5, label: 'Review & Submit' },
  ];

  const handleInputChange = (field: keyof RegistrationFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleAddPoint = () => {
    // Simulate drawing a point
    const lastPoint = formData.boundaryPoints[formData.boundaryPoints.length - 1];
    const newPt = {
      lat: lastPoint.lat - 0.001,
      lng: lastPoint.lng + 0.0015,
    };
    setFormData((prev) => ({
      ...prev,
      boundaryPoints: [...prev.boundaryPoints, newPt],
      calculatedAreaAcres: +(prev.calculatedAreaAcres + 0.8).toFixed(1),
    }));
  };

  const handleClearPoints = () => {
    setFormData((prev) => ({
      ...prev,
      boundaryPoints: [{ lat: -0.4281, lng: 36.9507 }],
      calculatedAreaAcres: 0.5,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const newId = `MKV-KE-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setGeneratedFarmerId(newId);

      const newRecord: FarmerRecord = {
        id: newId,
        name: formData.fullName,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
        farmImage: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=600&auto=format&fit=crop&q=80',
        mapImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnbVDx-eEjudAPz0zuOu1auNO7Ddiy5Grt0g77Yg_t0lrLaYAlHPIYi3h3_pB6lYmCGFMdHalbozXj-GrB-M4IAnHBWDN2Wi5rNhJkLteTYkA5mpqI0rBbM416l86bPX5CbN_Fx1Xi_-z2qhoQxOKs_wfd25E8LdVzgGbb0K6mjygggNcnGm3JDzWcuvvteaX3bf24gealHxmHG1xUP5lm6Uh0SlALtL3z-MlHjEifQKL5u5ZVYA',
        status: 'Pending',
        isActive: true,
        expires: 'Under Officer Audit',
        country: 'Kenya',
        region: formData.region,
        district: formData.district,
        ward: formData.ward,
        village: formData.village,
        coordinates: {
          lat: formData.boundaryPoints[0]?.lat || -0.4281,
          lng: formData.boundaryPoints[0]?.lng || 36.9507,
        },
        primaryCrop: formData.mainCrop,
        secondaryCrops: formData.secondaryCrops.split(',').map((s) => s.trim()),
        farmSizeAcres: formData.calculatedAreaAcres,
        validationDate: 'In Review',
        assessor: 'District Officer Desk',
        blockchainId: `0x${Math.random().toString(16).substring(2, 10)}...${Math.random().toString(16).substring(2, 6)}`,
        documentsCount: formData.uploadedFiles.length,
        documents: formData.uploadedFiles.map((f, i) => ({
          id: `doc-reg-${i}`,
          title: f.type,
          fileName: f.name,
          fileSize: f.size,
          type: f.type as any,
          status: 'Pending Review',
          uploadedAt: 'Just Now',
        })),
        history: [
          {
            id: 'h-reg-1',
            action: 'Farmer Application Registered',
            details: 'Initial registration form and GPS boundary points submitted.',
            timestamp: 'Just Now',
            type: 'update',
          },
        ],
      };

      onRegisterSuccess(newRecord);
      setIsSubmitting(false);
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Wizard Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-[#006c49] font-bold text-xs">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>EUDR Digital Farmer Credentials Registration</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-headline">
          Farmer & Farm Boundary Registration
        </h1>
        <p className="text-slate-600 text-sm">
          Complete the 5-step registration wizard to create your digital agricultural identity.
        </p>
      </div>

      {/* Stepper Progress Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center justify-between">
          {steps.map((s, idx) => (
            <React.Fragment key={s.num}>
              <div className="flex items-center gap-2">
                <div
                  className={`w-9 h-9 rounded-xl font-bold text-xs flex items-center justify-center transition-all ${
                    currentStep === s.num
                      ? 'bg-[#006c49] text-white shadow-md ring-4 ring-emerald-500/20'
                      : currentStep > s.num
                      ? 'bg-emerald-100 text-[#006c49]'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {currentStep > s.num ? <Check className="w-4 h-4" /> : s.num}
                </div>
                <span className="hidden sm:inline font-bold text-xs text-slate-700">{s.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <div
                  className={`h-1 flex-1 mx-2 rounded-full transition-colors ${
                    currentStep > s.num ? 'bg-emerald-500' : 'bg-slate-200'
                  }`}
                ></div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Main Wizard Form Body */}
      {generatedFarmerId ? (
        /* Submission Success Screen */
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-slate-200 shadow-xl text-center space-y-6 max-w-xl mx-auto">
          <div className="w-20 h-20 bg-emerald-100 text-[#006c49] rounded-full flex items-center justify-center mx-auto shadow-inner">
            <CheckCircle2 className="w-12 h-12" />
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-extrabold text-slate-900 font-headline">Registration Submitted!</h2>
            <p className="text-slate-600 text-sm">
              Your digital farmer application has been logged and assigned to the district verification office.
            </p>
          </div>

          <div className="bg-slate-900 text-white p-4 rounded-2xl font-mono text-center space-y-1">
            <span className="text-slate-400 text-xs uppercase block font-sans">Assigned Farmer Verification ID</span>
            <span className="text-2xl font-bold text-emerald-400 block">{generatedFarmerId}</span>
          </div>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('verification')}
              className="w-full sm:w-auto px-6 py-3 bg-[#006c49] text-white hover:bg-[#005236] rounded-xl font-bold text-xs transition-colors cursor-pointer shadow-md"
            >
              Search & Verify ID
            </button>
            <button
              onClick={() => onNavigate('officer-dashboard')}
              className="w-full sm:w-auto px-6 py-3 bg-slate-100 text-slate-800 hover:bg-slate-200 rounded-xl font-bold text-xs transition-colors cursor-pointer"
            >
              Open Officer Queue
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-6 md:p-8 rounded-3xl border border-slate-200/80 shadow-md space-y-8">
          {/* Step 1: Personal Info */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-slate-900 font-headline border-b border-slate-200 pb-3">
                1. Personal & Contact Information
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Full Official Name</label>
                  <input
                    type="text"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange('fullName', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Phone Number (Mobile Money enabled)</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dob}
                    onChange={(e) => handleInputChange('dob', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleInputChange('gender', e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="Female">Female</option>
                    <option value="Male">Male</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Region</label>
                  <input
                    type="text"
                    value={formData.region}
                    onChange={(e) => handleInputChange('region', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">District / Sub-County</label>
                  <input
                    type="text"
                    value={formData.district}
                    onChange={(e) => handleInputChange('district', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Farm Data */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-slate-900 font-headline border-b border-slate-200 pb-3">
                2. Agricultural & Land Tenure Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Farm / Estate Name</label>
                  <input
                    type="text"
                    value={formData.farmName}
                    onChange={(e) => handleInputChange('farmName', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Land Tenure Ownership Type</label>
                  <select
                    value={formData.ownershipType}
                    onChange={(e) => handleInputChange('ownershipType', e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                  >
                    <option value="Ancestral Title Deed">Freehold Title Deed</option>
                    <option value="Leasehold Agreement">Leasehold Agreement</option>
                    <option value="Customary Land Trust">Customary Land Trust</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Primary Commercial Crop</label>
                  <input
                    type="text"
                    value={formData.mainCrop}
                    onChange={(e) => handleInputChange('mainCrop', e.target.value)}
                    required
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-700">Secondary / Intercropped Crops</label>
                  <input
                    type="text"
                    value={formData.secondaryCrops}
                    onChange={(e) => handleInputChange('secondaryCrops', e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Interactive Map Polygon Drawing */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-in fade-in">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 font-headline">
                    3. GPS Polygon Boundary Plot Drawing
                  </h3>
                  <p className="text-xs text-slate-500">
                    Click "Add Boundary Vertex" to simulate marking farm corners on satellite map
                  </p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Calculated Area</span>
                  <span className="text-xl font-black text-[#006c49] font-headline">{formData.calculatedAreaAcres} Acres</span>
                </div>
              </div>

              {/* Map Simulator */}
              <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-500/40 h-72 shadow-inner group">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmu0MBETxjPfSWjQmRLXsyAULO4pM-GA7MXtgYshLps4SxBf9cJC-cT0vm80SiwJstT5dT3WnYYHv-u2_B4vKCIsCMSHveRSZ_uuUi9qqEbSRIp54hlS94D1-RangtynhNlbF7oFnDD5OcX94hVSdzYjP6-AT331ztK62mNjh1CeGolFxGve94ldd3-iAiKqJenIljmXkQSa9azOglM05qz-F6KJLoE8gmel85WNyCTCDOtAH62g"
                  alt="Satellite Drawing Canvas"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-emerald-950/20 pointer-events-none"></div>

                {/* Overlaid Points */}
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white p-3 rounded-xl text-xs space-y-1">
                  <span className="font-bold text-emerald-400 block">Vertices Placed: {formData.boundaryPoints.length}</span>
                  <span className="text-[11px] text-slate-300">
                    First Point: {formData.boundaryPoints[0]?.lat.toFixed(4)}°, {formData.boundaryPoints[0]?.lng.toFixed(4)}°
                  </span>
                </div>
              </div>

              {/* Polygon Controls */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddPoint}
                  className="px-4 py-2.5 bg-[#006c49] text-white hover:bg-[#005236] rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Boundary Vertex</span>
                </button>

                <button
                  type="button"
                  onClick={handleClearPoints}
                  className="px-4 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Boundary</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Document Upload */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-slate-900 font-headline border-b border-slate-200 pb-3">
                4. Upload Supporting Identity & Property Files
              </h3>

              <div className="border-2 border-dashed border-emerald-300 bg-emerald-50/50 p-8 rounded-2xl text-center space-y-3">
                <Upload className="w-10 h-10 text-emerald-600 mx-auto" />
                <div>
                  <span className="font-bold text-sm text-slate-900 block">Drag & Drop National ID or Land Deeds</span>
                  <span className="text-xs text-slate-500">Supports PDF, JPG, PNG up to 10MB</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">Attached Credentials</span>
                <div className="space-y-2">
                  {formData.uploadedFiles.map((f, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-emerald-600" />
                        <span className="font-bold text-slate-800">{f.name}</span>
                        <span className="text-slate-400">({f.size})</span>
                      </div>
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-[#006c49] font-bold text-[10px]">{f.type}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Review & Submit */}
          {currentStep === 5 && (
            <div className="space-y-6 animate-in fade-in">
              <h3 className="text-xl font-bold text-slate-900 font-headline border-b border-slate-200 pb-3">
                5. Declaration & Final Submission
              </h3>

              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3 text-xs text-slate-700">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Farmer Name</span>
                    <span className="font-bold text-slate-900 text-sm">{formData.fullName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Main Crop</span>
                    <span className="font-bold text-slate-900 text-sm">{formData.mainCrop}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Calculated Size</span>
                    <span className="font-bold text-slate-900 text-sm">{formData.calculatedAreaAcres} Acres</span>
                  </div>
                  <div>
                    <span className="text-slate-400 font-bold block uppercase text-[10px]">Region</span>
                    <span className="font-bold text-slate-900 text-sm">{formData.region} ({formData.district})</span>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <input
                  type="checkbox"
                  id="declaration"
                  checked={formData.declarationAgreed}
                  onChange={(e) => handleInputChange('declarationAgreed', e.target.checked)}
                  className="mt-0.5 w-4 h-4 text-emerald-600 rounded cursor-pointer"
                />
                <label htmlFor="declaration" className="text-xs text-slate-700 font-medium cursor-pointer">
                  I solemnly declare that all provided personal details, land tenure documents, and farm boundary coordinates are accurate and legally owned.
                </label>
              </div>
            </div>
          )}

          {/* Form Wizard Navigation Buttons */}
          <div className="flex items-center justify-between border-t border-slate-200 pt-6">
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((prev) => prev - 1)}
                className="px-5 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : (
              <div></div>
            )}

            {currentStep < 5 ? (
              <button
                type="button"
                onClick={() => setCurrentStep((prev) => prev + 1)}
                className="px-6 py-2.5 bg-[#006c49] text-white hover:bg-[#005236] rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={!formData.declarationAgreed || isSubmitting}
                className="px-8 py-3 bg-[#10b981] hover:bg-emerald-400 text-[#003823] font-black rounded-xl text-xs transition-all flex items-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Generating Digital Identity...</span>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Submit & Issue Credential</span>
                  </>
                )}
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
};
