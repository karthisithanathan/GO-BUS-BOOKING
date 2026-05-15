import { useState } from 'react';
import { HomeScreen } from './components/HomeScreen';
import { BottomNav } from './components/BottomNav';
import { ToastProvider } from './components/ToastProvider';
import { AIScreen } from './components/AIScreen';
import { ServicesScreen } from './components/ServicesScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { SchemesScreen } from './components/SchemesScreen';
import { ConstituencyScreen } from './components/ConstituencyScreen';
import { EducationScreen } from './components/EducationScreen';
import { HealthcareScreen } from './components/HealthcareScreen';
import { WalletScreen } from './components/WalletScreen';
import { SmartCitiesScreen } from './components/SmartCitiesScreen';
import { DistrictsScreen } from './components/DistrictsScreen';
import { ComplaintsScreen } from './components/ComplaintsScreen';
import { ElectricityScreen } from './components/ElectricityScreen';
import { WaterScreen } from './components/WaterScreen';
import { TransportScreen } from './components/TransportScreen';
import { VehiclesScreen } from './components/VehiclesScreen';
import { RationScreen } from './components/RationScreen';
import { HousingScreen } from './components/HousingScreen';
import { JobsScreen } from './components/JobsScreen';
import { PoliceScreen } from './components/PoliceScreen';
import { EmergencyScreen } from './components/EmergencyScreen';
import { HelpdeskScreen } from './components/HelpdeskScreen';
import { CCTVScreen } from './components/CCTVScreen';
import { AnalyticsScreen } from './components/AnalyticsScreen';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('home');
  const [darkMode, setDarkMode] = useState(true);

  const handleNavigate = (screen: string) => {
    setCurrentScreen(screen);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setCurrentScreen(tab);
  };

  const handleBack = () => {
    setCurrentScreen('services');
    setActiveTab('services');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} darkMode={darkMode} />;
      case 'services':
        return <ServicesScreen onNavigate={handleNavigate} darkMode={darkMode} />;
      case 'ai':
        return <AIScreen darkMode={darkMode} />;
      case 'dashboard':
        return <DashboardScreen darkMode={darkMode} />;
      case 'profile':
        return <ProfileScreen darkMode={darkMode} onDarkModeChange={setDarkMode} />;
      case 'schemes':
        return <SchemesScreen onBack={handleBack} darkMode={darkMode} />;
      case 'constituency':
        return <ConstituencyScreen onBack={handleBack} darkMode={darkMode} />;
      case 'education':
        return <EducationScreen onBack={handleBack} darkMode={darkMode} />;
      case 'healthcare':
        return <HealthcareScreen onBack={handleBack} darkMode={darkMode} />;
      case 'wallet':
        return <WalletScreen onBack={handleBack} darkMode={darkMode} />;
      case 'smartcities':
        return <SmartCitiesScreen onBack={handleBack} darkMode={darkMode} />;
      case 'districts':
        return <DistrictsScreen onBack={handleBack} darkMode={darkMode} />;
      case 'complaints':
        return <ComplaintsScreen onBack={handleBack} darkMode={darkMode} />;
      case 'electricity':
        return <ElectricityScreen onBack={handleBack} darkMode={darkMode} />;
      case 'water':
        return <WaterScreen onBack={handleBack} darkMode={darkMode} />;
      case 'transport':
        return <TransportScreen onBack={handleBack} darkMode={darkMode} />;
      case 'vehicles':
        return <VehiclesScreen onBack={handleBack} darkMode={darkMode} />;
      case 'ration':
        return <RationScreen onBack={handleBack} darkMode={darkMode} />;
      case 'housing':
        return <HousingScreen onBack={handleBack} darkMode={darkMode} />;
      case 'jobs':
        return <JobsScreen onBack={handleBack} darkMode={darkMode} />;
      case 'police':
        return <PoliceScreen onBack={handleBack} darkMode={darkMode} />;
      case 'emergency':
        return <EmergencyScreen onBack={handleBack} darkMode={darkMode} />;
      case 'helpdesk':
        return <HelpdeskScreen onBack={handleBack} darkMode={darkMode} />;
      case 'cctv':
        return <CCTVScreen onBack={handleBack} darkMode={darkMode} />;
      case 'analytics':
        return <AnalyticsScreen onBack={handleBack} darkMode={darkMode} />;
      default:
        return <HomeScreen onNavigate={handleNavigate} darkMode={darkMode} />;
    }
  };

  return (
    <div className={`w-full h-full max-w-[1920px] mx-auto overflow-hidden relative ${
      darkMode
        ? 'bg-gradient-to-b from-[#0a0a0f] via-[#0f0a1f] to-[#0a0a0f]'
        : 'bg-white'
    }`}>
      <style dangerouslySetInnerHTML={{ __html: `
        ${!darkMode ? `
          h1, h2, h3, h4 { color: #0f172a !important; }
          .text-white { color: #0f172a !important; }
          .text-gray-400 { color: #64748b !important; }
          .text-gray-500 { color: #94a3b8 !important; }
          .text-purple-400, .text-purple-500 { color: #38bdf8 !important; }
          .text-pink-400 { color: #38bdf8 !important; }
          .text-blue-400 { color: #38bdf8 !important; }
          .text-cyan-400 { color: #22d3ee !important; }
          .text-green-400 { color: #22c55e !important; }
          .text-yellow-400 { color: #eab308 !important; }
          .text-red-400 { color: #ef4444 !important; }
          .text-indigo-400 { color: #38bdf8 !important; }
          .text-orange-400 { color: #fb923c !important; }
          .backdrop-blur-xl { background: rgba(255, 255, 255, 0.98) !important; backdrop-filter: blur(10px); border: 1px solid #e0f2fe; }
          .bg-white\\/5 { background: #ffffff !important; border: 1px solid #e0f2fe !important; box-shadow: 0 2px 8px rgba(56, 189, 248, 0.1); }
          .bg-black\\/80 { background: rgba(255, 255, 255, 0.98) !important; backdrop-filter: blur(10px); border-top: 1px solid #e0f2fe; }
          .border-white\\/10 { border-color: #e0f2fe !important; }
          .bg-purple-600\\/20 { background: #f0f9ff !important; }
          .bg-yellow-600\\/20 { background: #fef9c3 !important; }
          .bg-cyan-600\\/20 { background: #ecfeff !important; }
          .bg-green-600\\/20 { background: #dcfce7 !important; }
          .bg-blue-600\\/20 { background: #f0f9ff !important; }
          .bg-indigo-600\\/20 { background: #f0f9ff !important; }
          .bg-red-600\\/20 { background: #fee2e2 !important; }
          .bg-green-500\\/20 { background: #dcfce7 !important; }
          .bg-gradient-to-r.from-indigo-600.to-purple-600 { background: #38bdf8 !important; }
          .bg-gradient-to-br.from-indigo-600\\/20.to-purple-600\\/20 { background: #f0f9ff !important; }
          .bg-indigo-600 { background: #38bdf8 !important; }
          .bg-gradient-to-r.from-purple-600.to-pink-600 { background: #38bdf8 !important; }
          .bg-gradient-to-r.from-purple-600\\/20.to-pink-600\\/20 { background: #f0f9ff !important; }
          .bg-gradient-to-r.from-green-500.to-emerald-500 { background: #22c55e !important; }
          .bg-gradient-to-r.from-yellow-500.to-orange-500 { background: #eab308 !important; }
          .bg-gradient-to-r.from-red-500.to-pink-500 { background: #ef4444 !important; }
          .bg-gradient-to-br.from-purple-600.to-pink-600 { background: #38bdf8 !important; }
          .bg-gradient-to-br.from-purple-600\\/20.to-pink-600\\/20 { background: #f0f9ff !important; }
          .bg-gradient-to-br.from-purple-600.via-purple-500.to-pink-500 { background: #38bdf8 !important; }
          .bg-purple-600\\/30 { background: rgba(56, 189, 248, 0.15) !important; }
          .text-purple-500 { color: #38bdf8 !important; }
          .bg-purple-600 { background: #38bdf8 !important; }
          .bg-purple-500 { background: #38bdf8 !important; }
          .border-purple-500 { border-color: #38bdf8 !important; }
          .border-purple-600\\/30 { border-color: rgba(56, 189, 248, 0.3) !important; }
          .hover\\:text-purple-400:hover { color: #38bdf8 !important; }
        ` : ''}
      `}} />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {darkMode ? (
          <>
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
          </>
        ) : (
          <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-purple-50/50 to-transparent" />
        )}
      </div>

      <div className="relative z-10 w-full h-full">
        {renderScreen()}
      </div>

      <BottomNav activeTab={activeTab} onTabChange={handleTabChange} darkMode={darkMode} />
      <ToastProvider darkMode={darkMode} />
    </div>
  );
}