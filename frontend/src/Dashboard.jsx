import { useState } from 'react';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import HomePage from './components/home/HomePage';
import WeirModule from './components/weir/WeirModule';
import SettlingBasinModule from './components/settlingbasin/SettlingBasinModule';
import TrashrackModule from './components/trashrack/TrashrackModule';

// --- 1. IMPORT ALL THE NEW PLACEHOLDER MODULES ---
import TurbineSelectionModule from './components/hydromechanical/TurbineSelectionModule';
import GeneratorSelectionModule from './components/electromechanical/GeneratorSelectionModule';
import VoltageSelectionModule from './components/transmission/VoltageSelectionModule';
import LossCalculationModule from './components/transmission/LossCalculationModule';
import ConductorOptimizationModule from './components/transmission/ConductorOptimizationModule';
import PenstockPipeOptimizationModule from './components/penstock/PenstockPipeOptimizationModule';
import TunnelDiameterOptimizationModule from './components/tunnel/TunnelDiameterOptimizationModule';

export default function Dashboard() {
  const [activeModule, setActiveModule] = useState('home');

  const renderActiveModule = () => {
    switch (activeModule) {
      case 'weir': return <WeirModule />;
      case 'settlingbasin': return <SettlingBasinModule />;
      case 'trashrack': return <TrashrackModule />;
      case 'turbine_selection': return <TurbineSelectionModule />;
      case 'generator_selection': return <GeneratorSelectionModule />;
      case 'voltage_selection': return <VoltageSelectionModule />;
      case 'loss_calculation': return <LossCalculationModule />;
      case 'conductor_optimization': return <ConductorOptimizationModule />;
      case 'penstock_optimization': return <PenstockPipeOptimizationModule />;
      case 'tunnel_optimization': return <TunnelDiameterOptimizationModule />;
      case 'home':
      default: return <HomePage onNavigate={setActiveModule} />;
    }
  };

  return (
    <div className="app-container">
      <Header />
      <div className="main-layout">
        <Sidebar onNavigate={setActiveModule} activeModule={activeModule} />
        <div className="main-content-wrapper">
          <main className="content-area">
            {renderActiveModule()}
          </main>
        </div>
      </div>
    </div>
  );
} 