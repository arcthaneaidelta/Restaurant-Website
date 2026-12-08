import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/navigation/Navbar';
import { Footer } from './components/layout/Footer';
import { BrandLoader } from './components/layout/BrandLoader';
import { PageTransition, ScrollToTop } from './components/layout/PageTransition';
import { LegalModal } from './components/ui/LegalModal';
import { HomePage } from './pages/Home/HomePage';
import { AboutPage } from './pages/About/AboutPage';
import { FranchisePage } from './pages/Franchise/FranchisePage';
import { CareersPage } from './pages/Careers/CareersPage';
import { LocationsPage } from './pages/Locations/LocationsPage';
import { LocationDetailPage } from './pages/Locations/LocationDetailPage';
import { RealEstatePage } from './pages/RealEstate/RealEstatePage';
import { CommunityPage } from './pages/Community/CommunityPage';
import { ContactPage } from './pages/Contact/ContactPage';
import { NotFoundPage } from './pages/NotFound/NotFoundPage';

interface RoutedContentProps {
  onOpenSecurityNote: () => void;
}

const RoutedContent: React.FC<RoutedContentProps> = ({ onOpenSecurityNote }) => {
  const location = useLocation();

  return (
    <PageTransition key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route
          path="/franchise"
          element={<FranchisePage onOpenSecurityNote={onOpenSecurityNote} />}
        />
        <Route
          path="/careers"
          element={<CareersPage onOpenSecurityNote={onOpenSecurityNote} />}
        />
        <Route path="/locations" element={<LocationsPage />} />
        <Route path="/locations/:slug" element={<LocationDetailPage />} />
        <Route
          path="/real-estate"
          element={<RealEstatePage onOpenSecurityNote={onOpenSecurityNote} />}
        />
        <Route
          path="/community"
          element={<CommunityPage onOpenSecurityNote={onOpenSecurityNote} />}
        />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </PageTransition>
  );
};

export const App: React.FC = () => {
  const [loaderDone, setLoaderDone] = useState(false);
  const [legalModal, setLegalModal] = useState<
    'privacy' | 'terms' | 'architecture' | null
  >(null);

  return (
    <BrowserRouter>
      <ScrollToTop />
      {!loaderDone && <BrandLoader onComplete={() => setLoaderDone(true)} />}

      <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-olive focus:text-white focus:text-xs focus:uppercase focus:tracking-editorial"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <RoutedContent onOpenSecurityNote={() => setLegalModal('architecture')} />
        </main>

        <Footer onOpenLegal={(type) => setLegalModal(type)} />

        <LegalModal type={legalModal} onClose={() => setLegalModal(null)} />
      </div>
    </BrowserRouter>
  );
};

export default App;
