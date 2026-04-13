import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './components/AuthProvider';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { BrowseCrops } from './components/BrowseCrops';
import { RoleSelection } from './components/RoleSelection';
import { AddCropModal } from './components/AddCropModal';
import { useAuth } from './components/AuthProvider';
import { Plus } from 'lucide-react';

const AppContent: React.FC = () => {
  const { profile } = useAuth();
  const [isAddCropOpen, setIsAddCropOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#fdfdfb] font-sans selection:bg-green-100 selection:text-green-900">
      <Navbar />
      <RoleSelection />
      
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/browse" element={<BrowseCrops />} />
          {/* Add more routes as needed */}
        </Routes>
      </main>

      {profile?.role === 'farmer' && (
        <button
          onClick={() => setIsAddCropOpen(true)}
          className="fixed bottom-8 right-8 bg-green-600 text-white p-4 rounded-full shadow-2xl shadow-green-200 hover:bg-green-700 hover:scale-110 transition-all z-40 group"
        >
          <Plus className="w-6 h-6" />
          <span className="absolute right-full mr-4 bg-gray-900 text-white px-3 py-1.5 rounded-lg text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            List New Crop
          </span>
        </button>
      )}

      <AddCropModal isOpen={isAddCropOpen} onClose={() => setIsAddCropOpen(false)} />
      
      <footer className="bg-white border-t border-gray-100 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-sm">© 2024 Grearn Salone. Built for Sierra Leone.</p>
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <AppContent />
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}
