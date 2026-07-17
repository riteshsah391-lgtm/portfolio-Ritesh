import { useState } from 'react';
import { StoreProvider } from './context/StoreContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Thumbnails from './components/Thumbnails';
import SocialMedia from './components/SocialMedia';
import VideoEditing from './components/VideoEditing';
import Testimonials from './components/Testimonials';
import OrderForm from './components/OrderForm';
import Footer from './components/Footer';
import LoginPage from './components/dashboard/LoginPage';
import DashboardRouter from './components/dashboard/DashboardRouter';
import { Lock } from 'lucide-react';

function AppContent() {
  const { isAuthenticated } = useAuth();
  const [view, setView] = useState<'website' | 'login' | 'dashboard'>('website');

  // If authenticated and not viewing website, show dashboard
  if (isAuthenticated && view === 'login') {
    setView('dashboard');
  }

  if (view === 'login' && !isAuthenticated) {
    return <LoginPage />;
  }

  if (view === 'dashboard' && isAuthenticated) {
    return <DashboardRouter onViewWebsite={() => setView('website')} />;
  }

  // Public website
  return (
    <div className="min-h-screen bg-navy-900 text-text-primary font-body noise-overlay">
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <Services />
        <Thumbnails />
        <SocialMedia />
        <VideoEditing />
        <Testimonials />
        <OrderForm />
      </main>
      <Footer />

      {/* Staff login button */}
      <button
        onClick={() => setView(isAuthenticated ? 'dashboard' : 'login')}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-2xl bg-gradient-to-r from-primary to-accent text-white shadow-2xl shadow-primary/40 flex items-center justify-center hover:scale-110 transition-transform duration-300 group"
        title="Staff Login"
      >
        <Lock className="w-5 h-5 group-hover:scale-110 transition-transform" />
      </button>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <StoreProvider>
        <AppContent />
      </StoreProvider>
    </AuthProvider>
  );
}
