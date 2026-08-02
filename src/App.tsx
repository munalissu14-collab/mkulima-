import React, { useState } from 'react';
import { ViewMode, FarmerRecord, OfficerQueueItem, FieldVisit } from './types';
import { INITIAL_FARMERS, INITIAL_OFFICER_QUEUE, TODAY_FIELD_VISITS } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CertificateModal } from './components/CertificateModal';
import { QrScannerModal } from './components/QrScannerModal';
import { HomeView } from './views/HomeView';
import { VerificationView } from './views/VerificationView';
import { FarmerDashboardView } from './views/FarmerDashboardView';
import { OfficerDashboardView } from './views/OfficerDashboardView';
import { RegistrationWizardView } from './views/RegistrationWizardView';

export function App() {
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [farmers, setFarmers] = useState<FarmerRecord[]>(INITIAL_FARMERS);
  const [officerQueue, setOfficerQueue] = useState<OfficerQueueItem[]>(INITIAL_OFFICER_QUEUE);
  const [fieldVisits, setFieldVisits] = useState<FieldVisit[]>(TODAY_FIELD_VISITS);
  const [selectedFarmerId, setSelectedFarmerId] = useState<string>('MKV-TZ-2026-001245');

  // Modals state
  const [certificateFarmer, setCertificateFarmer] = useState<FarmerRecord | null>(null);
  const [showQrScanner, setShowQrScanner] = useState<boolean>(false);

  // Active farmer for Farmer Dashboard (defaults to Juma Hassan)
  const loggedInFarmer = farmers.find((f) => f.id === 'MKV-TZ-2026-001245') || farmers[0];

  const handleRegisterSuccess = (newFarmer: FarmerRecord) => {
    setFarmers((prev) => [newFarmer, ...prev]);
    setSelectedFarmerId(newFarmer.id);

    // Add to officer queue
    const queueItem: OfficerQueueItem = {
      id: `queue-${Date.now()}`,
      farmerId: newFarmer.id,
      farmerName: newFarmer.name,
      initials: newFarmer.name
        .split(' ')
        .map((n) => n[0])
        .join(''),
      region: newFarmer.region,
      subRegion: `${newFarmer.district} / ${newFarmer.village}`,
      submittedDate: 'Just Now',
      status: 'Pending',
      priority: 'Normal',
      farmSize: `${newFarmer.farmSizeAcres} Acres`,
      mainCrop: newFarmer.primaryCrop,
    };
    setOfficerQueue((prev) => [queueItem, ...prev]);
  };

  const handleApproveFarmer = (farmerId: string) => {
    setFarmers((prev) =>
      prev.map((f) =>
        f.id === farmerId
          ? {
              ...f,
              status: 'Verified',
              expires: 'Dec 2027',
              validationDate: 'Today',
              history: [
                {
                  id: `h-app-${Date.now()}`,
                  action: 'Field Inspection Approved',
                  details: 'Officer Mwangi verified property deeds and satellite polygon boundary.',
                  timestamp: 'Just Now',
                  type: 'approval',
                },
                ...f.history,
              ],
            }
          : f
      )
    );

    setOfficerQueue((prev) => prev.filter((item) => item.farmerId !== farmerId));
  };

  const handleFlagFarmer = (farmerId: string) => {
    setOfficerQueue((prev) =>
      prev.map((item) =>
        item.farmerId === farmerId
          ? { ...item, priority: 'High Priority', status: 'Under Review' }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9ff] text-[#0b1c30]">
      {/* Navigation */}
      <Navbar
        currentView={currentView}
        onNavigate={(view) => setCurrentView(view)}
        onOpenQrScanner={() => setShowQrScanner(true)}
      />

      {/* Main View Router */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 pt-6">
        {currentView === 'home' && (
          <HomeView
            onNavigate={(view) => setCurrentView(view)}
            onSelectFarmerToVerify={(farmerId) => setSelectedFarmerId(farmerId)}
          />
        )}

        {currentView === 'verification' && (
          <VerificationView
            farmers={farmers}
            selectedFarmerId={selectedFarmerId}
            onSelectFarmer={(id) => setSelectedFarmerId(id)}
            onOpenCertificate={(farmer) => setCertificateFarmer(farmer)}
            onOpenQrScanner={() => setShowQrScanner(true)}
          />
        )}

        {currentView === 'farmer-dashboard' && (
          <FarmerDashboardView
            farmer={loggedInFarmer}
            onNavigate={(view) => setCurrentView(view)}
            onOpenCertificate={(farmer) => setCertificateFarmer(farmer)}
          />
        )}

        {currentView === 'officer-dashboard' && (
          <OfficerDashboardView
            queue={officerQueue}
            farmers={farmers}
            fieldVisits={fieldVisits}
            onApproveFarmer={handleApproveFarmer}
            onFlagFarmer={handleFlagFarmer}
          />
        )}

        {currentView === 'register' && (
          <RegistrationWizardView
            onRegisterSuccess={handleRegisterSuccess}
            onNavigate={(view) => setCurrentView(view)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer onNavigate={(view) => setCurrentView(view)} />

      {/* Certificate Modal */}
      {certificateFarmer && (
        <CertificateModal
          farmer={certificateFarmer}
          onClose={() => setCertificateFarmer(null)}
        />
      )}

      {/* QR Scanner Modal */}
      {showQrScanner && (
        <QrScannerModal
          onScanResult={(scannedId) => {
            setShowQrScanner(false);
            setSelectedFarmerId(scannedId);
            setCurrentView('verification');
          }}
          onClose={() => setShowQrScanner(false)}
        />
      )}
    </div>
  );
}

export default App;
