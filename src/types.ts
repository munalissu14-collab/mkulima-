export type ViewMode = 'home' | 'verification' | 'farmer-dashboard' | 'officer-dashboard' | 'register';

export interface FarmerRecord {
  id: string; // e.g., "MKV-TZ-2026-001245"
  name: string;
  avatar: string;
  farmImage: string;
  mapImage: string;
  status: 'Verified' | 'Pending' | 'Under Review' | 'Rejected';
  isActive: boolean;
  expires: string;
  country: string;
  region: string;
  district: string;
  ward: string;
  village: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  primaryCrop: string;
  secondaryCrops: string[];
  farmSizeAcres: number;
  validationDate: string;
  assessor: string;
  blockchainId: string;
  documentsCount: number;
  documents: {
    id: string;
    title: string;
    fileName: string;
    fileSize: string;
    type: 'National ID' | 'Land Deed' | 'Farm Photo' | 'Lease Agreement';
    status: 'Approved' | 'Pending Review' | 'Rejected';
    uploadedAt: string;
  }[];
  history: {
    id: string;
    action: string;
    details: string;
    timestamp: string;
    type: 'approval' | 'document' | 'update' | 'field-visit';
  }[];
}

export interface OfficerQueueItem {
  id: string;
  farmerId: string;
  farmerName: string;
  initials: string;
  region: string;
  subRegion: string;
  submittedDate: string;
  status: 'Pending' | 'Under Review' | 'Approved' | 'Rejected';
  priority: 'High Priority' | 'Normal' | 'Low';
  farmSize: string;
  mainCrop: string;
}

export interface FieldVisit {
  id: string;
  title: string;
  time: string;
  gpsCoords: string;
  location: string;
  priorityTag: string;
  mapImage: string;
  farmerName: string;
  contact: string;
  notes: string;
}

export interface RegistrationFormData {
  fullName: string;
  phone: string;
  dob: string;
  gender: string;
  region: string;
  district: string;
  ward: string;
  village: string;
  farmName: string;
  farmSizeAcres: number;
  ownershipType: string;
  mainCrop: string;
  experienceYears: number;
  secondaryCrops: string;
  boundaryPoints: { lat: number; lng: number }[];
  calculatedAreaAcres: number;
  uploadedFiles: { name: string; size: string; type: string }[];
  declarationAgreed: boolean;
}
