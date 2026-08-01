import React, { useState } from 'react';
import { LoadingScreen } from './components/LoadingScreen';
import { TelegramGateModal } from './components/TelegramGateModal';
import { FloatingToolsBackground } from './components/FloatingToolsBackground';
import { Navbar } from './components/Navbar';
import { HeroCard } from './components/HeroCard';
import { StatsCard } from './components/StatsCard';
import { PortfolioGrid } from './components/PortfolioGrid';
import { ServicesCard } from './components/ServicesCard';
import { ApprenticeshipCard } from './components/ApprenticeshipCard';
import { TestimonialsCard } from './components/TestimonialsCard';
import { OrderFormCard } from './components/OrderFormCard';
import { ContactCard } from './components/ContactCard';
import { Footer } from './components/Footer';
import { GarmentItem } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isTelegramVerified, setIsTelegramVerified] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const [isApprenticeshipModalOpen, setIsApprenticeshipModalOpen] = useState(false);

  const handleOpenOrderForm = (serviceTitle?: string) => {
    if (serviceTitle) {
      setPreselectedService(serviceTitle);
    }
    const orderElem = document.getElementById('order');
    if (orderElem) {
      orderElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGarmentSelectForOrder = (garment: GarmentItem) => {
    setPreselectedService(`Custom Order: ${garment.title} (${garment.categoryLabel})`);
    const orderElem = document.getElementById('order');
    if (orderElem) {
      orderElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExplorePortfolio = () => {
    const portfolioElem = document.getElementById('portfolio');
    if (portfolioElem) {
      portfolioElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-[#1C1B1A] font-sans selection:bg-[#C05638] selection:text-white">
      {/* 1. Brief Loading Page */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* 2. Mandatory Telegram Channel Verification Modal */}
      {!isLoading && !isTelegramVerified && (
        <TelegramGateModal onVerified={() => setIsTelegramVerified(true)} />
      )}

      {/* 2. Site-wide Floating Tailoring Tools & Atmospheric Background */}
      <FloatingToolsBackground />

      {/* Main Container */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* Navigation Bar */}
        <Navbar
          onOpenOrderForm={handleOpenOrderForm}
          onOpenApprenticeshipModal={() => setIsApprenticeshipModalOpen(true)}
        />

        {/* Main Bento Grid Layout */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-12 space-y-8">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            
            {/* a) Hero Card */}
            <HeroCard
              onOpenOrderForm={() => handleOpenOrderForm()}
              onExplorePortfolio={handleExplorePortfolio}
            />

            {/* h) Stats & Milestones Card */}
            <StatsCard />

            {/* c) Portfolio / Work Gallery Grid */}
            <PortfolioGrid onSelectForOrder={handleGarmentSelectForOrder} />

            {/* f) Services & Pricing Card */}
            <ServicesCard onSelectService={handleOpenOrderForm} />

            {/* d) Apprenticeship Academy Card */}
            <ApprenticeshipCard
              isOpenModalInitially={isApprenticeshipModalOpen}
              onCloseModalInitially={() => setIsApprenticeshipModalOpen(false)}
            />

            {/* e) Client Testimonials Card */}
            <TestimonialsCard />

            {/* g) Place an Order Form Card */}
            <OrderFormCard preselectedService={preselectedService} />

            {/* i) Contact & Consultation Card */}
            <ContactCard />

          </div>

        </main>

        {/* j) Footer */}
        <Footer />

      </div>
    </div>
  );
}
