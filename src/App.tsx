import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { Hero } from './components/Hero';
import { ScrollingBanner } from './components/ScrollingBanner';
import { Services } from './components/Services';
import { Process } from './components/Process';
import { PromoBanner } from './components/PromoBanner';
import { Features } from './components/Features';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { Impressum } from './components/Impressum';
import { Datenschutz } from './components/Datenschutz';
import { CookieBanner } from './components/CookieBanner';

function HomePage() {
  const navigate = useNavigate();
  
  const handleOpenCookieSettings = () => {
    if ((window as any).openCookieSettings) {
      (window as any).openCookieSettings();
    }
  };
  
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <ScrollingBanner />
      <Services />
      <PromoBanner />
      <Process />
      <Features />
      <CTA />
      <Footer 
        onImpressumClick={() => navigate('/impressum')}
        onDatenschutzClick={() => navigate('/datenschutz')}
        onCookieSettingsClick={handleOpenCookieSettings}
      />
      <CookieBanner onOpenSettings={handleOpenCookieSettings} />
    </div>
  );
}

function ImpressumPage() {
  const navigate = useNavigate();
  return <Impressum onBack={() => navigate('/')} />;
}

function DatenschutzPage() {
  const navigate = useNavigate();
  return <Datenschutz onBack={() => navigate('/')} />;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/impressum" element={<ImpressumPage />} />
        <Route path="/datenschutz" element={<DatenschutzPage />} />
      </Routes>
    </BrowserRouter>
  );
}