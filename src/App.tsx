import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustSection } from './components/TrustSection';
import { HowItWorks } from './components/HowItWorks';
import { FeaturedMembers } from './components/FeaturedMembers';
import { PremiumPlans } from './components/PremiumPlans';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [authModal, setAuthModal] = useState<{ isOpen: boolean; type: 'login' | 'signup' }>({
    isOpen: false,
    type: 'login'
  });

  const openAuth = (type: 'login' | 'signup') => {
    setAuthModal({ isOpen: true, type });
  };

  const closeAuth = () => {
    setAuthModal({ ...authModal, isOpen: false });
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans text-slate-800">
      <Navbar onOpenAuth={openAuth} />
      
      <main className="flex-grow">
        <Hero onOpenSignup={() => openAuth('signup')} />
        <TrustSection />
        <HowItWorks />
        <FeaturedMembers onOpenSignup={() => openAuth('signup')} />
        <PremiumPlans />
      </main>

      <Footer />

      <AuthModal 
        isOpen={authModal.isOpen}
        type={authModal.type}
        onClose={closeAuth}
        onSwitchType={(type) => setAuthModal({ isOpen: true, type })}
      />
    </div>
  );
}
