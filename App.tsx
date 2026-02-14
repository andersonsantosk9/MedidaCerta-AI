import React, { useState } from 'react';
import { Camera, Ruler, User, ShoppingBag, LayoutDashboard, Menu, X, CheckCircle, Smartphone } from 'lucide-react';
import { BodyMeasurements, ViewState } from './types';
import { INITIAL_MEASUREMENTS } from './constants';
import CameraMeasurement from './components/CameraMeasurement';
import ManualMeasurement from './components/ManualMeasurement';
import FittingRoom from './components/FittingRoom';
import StoreDashboard from './components/StoreDashboard';
import Pricing from './components/Pricing';
import UserProfile from './components/UserProfile';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [measurements, setMeasurements] = useState<BodyMeasurements>(INITIAL_MEASUREMENTS);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleMeasurementsUpdate = (newMeasurements: Partial<BodyMeasurements>) => {
    setMeasurements(prev => ({ ...prev, ...newMeasurements }));
  };

  const NavButton: React.FC<{ view: ViewState; icon: React.ReactNode; label: string }> = ({ view, icon, label }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setIsMenuOpen(false);
      }}
      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors w-full md:w-auto ${
        currentView === view 
          ? 'bg-blue-600 text-white' 
          : 'text-slate-300 hover:bg-slate-800 hover:text-white'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-900 text-slate-50 flex flex-col">
      {/* Navigation Bar */}
      <nav className="border-b border-slate-800 bg-slate-900/95 sticky top-0 z-50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center cursor-pointer" onClick={() => setCurrentView('home')}>
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg mr-3">
                <Smartphone size={24} className="text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight">MedidaCerta AI</span>
            </div>
            
            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-2">
              <NavButton view="home" icon={<User size={18} />} label="Perfil" />
              <NavButton view="camera-measure" icon={<Camera size={18} />} label="Medir (IA)" />
              <NavButton view="manual-measure" icon={<Ruler size={18} />} label="Manual" />
              <NavButton view="fitting-room" icon={<ShoppingBag size={18} />} label="Provador" />
              <NavButton view="dashboard" icon={<LayoutDashboard size={18} />} label="Lojista" />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-300 hover:text-white p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-800 px-2 pt-2 pb-3 space-y-1 border-b border-slate-700">
            <NavButton view="home" icon={<User size={18} />} label="Perfil & Início" />
            <NavButton view="camera-measure" icon={<Camera size={18} />} label="Medição IA" />
            <NavButton view="manual-measure" icon={<Ruler size={18} />} label="Medição Manual" />
            <NavButton view="fitting-room" icon={<ShoppingBag size={18} />} label="Provador Virtual" />
            <NavButton view="dashboard" icon={<LayoutDashboard size={18} />} label="Painel Lojista" />
            <NavButton view="pricing" icon={<CheckCircle size={18} />} label="Planos" />
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {currentView === 'home' && (
          <UserProfile />
        )}

        {currentView === 'camera-measure' && (
          <CameraMeasurement onComplete={(m) => {
            handleMeasurementsUpdate(m);
            setCurrentView('fitting-room');
          }} />
        )}

        {currentView === 'manual-measure' && (
          <ManualMeasurement 
            currentMeasurements={measurements} 
            onSave={(m) => {
              handleMeasurementsUpdate(m);
              setCurrentView('fitting-room');
            }} 
          />
        )}

        {currentView === 'fitting-room' && (
          <FittingRoom measurements={measurements} />
        )}

        {currentView === 'dashboard' && (
          <StoreDashboard />
        )}
        
        {currentView === 'pricing' && (
          <Pricing />
        )}
      </main>

      <footer className="bg-slate-900 border-t border-slate-800 py-6 mt-12">
        <div className="container mx-auto px-4 text-center text-slate-500 text-sm">
          <p>© 2024 MedidaCerta AI. Todos os direitos reservados.</p>
          <p className="mt-2 flex items-center justify-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            LGPD Compliance & Criptografia Ponta-a-Ponta
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
