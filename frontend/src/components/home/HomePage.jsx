// In frontend/src/components/home/HomePage.jsx
import { useState } from 'react';

export default function HomePage({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Civil');
  const [activeSubtopic, setActiveSubtopic] = useState('Headworks');

  // --- MODULE DEFINITIONS ---
  const headworksModules = [
    { id: 'weir', title: 'Weir Design', description: 'Calculate the discharge over a ogee weir based on its geometry and head.' },
    { id: 'settlingbasin', title: 'Settling Basin', description: 'Determine the required surface area and dimensions for a settling basin to remove suspended particles.' },
    { id: 'trashrack', title: 'Trash Rack', description: 'Estimate the hydraulic head loss through a trash rack based on its design parameters.' },
  ];

  const waterConveyanceModules = [
    { id: 'penstock_optimization', title: 'Penstock Pipe Optimization', description: 'Optimize the diameter of the penstock pipe based on flow and material costs.' },
  ];

  const tunnelModules = [
    { id: 'tunnel_optimization', title: 'Tunnel Diameter Optimization', description: 'Find the most economical tunnel diameter for water conveyance.' },
  ];
  
  const hydroMechanicalModules = [
    { id: 'turbine_selection', title: 'Turbine Selection', description: 'Select the appropriate turbine type based on site conditions.' },
  ];
  
  const electroMechanicalModules = [
    { id: 'generator_selection', title: 'Generator Selection', description: 'Size a generator based on power output and operational speed.' },
  ];

  const transmissionModules = [
    { id: 'voltage_selection', title: 'Voltage Selection', description: 'Determine the optimal voltage level for power transmission.' },
    { id: 'loss_calculation', title: 'Loss Calculation', description: 'Calculate I²R losses in transmission lines.' },
    { id: 'conductor_optimization', title: 'Conductor Optimization', description: 'Optimize conductor size based on Kelvin\'s economic law.' },
  ];

  // Helper function to render cards
  const renderCards = (modules) => (
    <div className="module-grid">
      {modules.map(module => (
        <a key={module.id} href="#" className="module-card-link" onClick={(e) => { e.preventDefault(); onNavigate(module.id); }}>
          <h3>{module.title}</h3>
          <p>{module.description}</p>
        </a>
      ))}
    </div>
  );

  return (
    <div className="home-page">
      <h2>Welcome To The Tac Hydro Design Suite</h2>
      <p className="subtitle">This is our official platform to design and analyze various hydraulic structures.</p>

      <div className="main-nav-tabs">
        <button className={`nav-tab ${activeTab === 'Civil' ? 'active' : ''}`} onClick={() => setActiveTab('Civil')}>Civil</button>
        <button className={`nav-tab ${activeTab === 'Hydromechanical' ? 'active' : ''}`} onClick={() => setActiveTab('Hydromechanical')}>Hydromechanical</button>
        <button className={`nav-tab ${activeTab === 'Electromechanical' ? 'active' : ''}`} onClick={() => setActiveTab('Electromechanical')}>Electromechanical</button>
        <button className={`nav-tab ${activeTab === 'Transmission' ? 'active' : ''}`} onClick={() => setActiveTab('Transmission')}>Transmission Lines</button>
      </div>

      <div className="tab-content">
        {activeTab === 'Civil' && (
          <div className="civil-subtopics">
            <div className="subtopic-tabs">
              {['Headworks', 'Water Conveyance', 'Tunnel'].map(sub => (
                <button
                  key={sub}
                  className={`subtopic-tab nav-tab-small ${activeSubtopic === sub ? 'active' : ''}`}
                  onClick={() => setActiveSubtopic(sub)}
                >
                  {sub}
                </button>
              ))}
            </div>
            <div className="subtopic-content">
              {activeSubtopic === 'Headworks' && (
                <>
                  <h3 className="category-subheader">Headworks</h3>
                  {renderCards(headworksModules)}
                </>
              )}
              {activeSubtopic === 'Water Conveyance' && (
                <>
                  <h3 className="category-subheader">Water Conveyance</h3>
                  {renderCards(waterConveyanceModules)}
                </>
              )}
              {activeSubtopic === 'Tunnel' && (
                <>
                  <h3 className="category-subheader">Tunnel</h3>
                  {renderCards(tunnelModules)}
                </>
              )}
            </div>
          </div>
        )}
        {activeTab === 'Hydromechanical' && renderCards(hydroMechanicalModules)}
        {activeTab === 'Electromechanical' && renderCards(electroMechanicalModules)}
        {activeTab === 'Transmission' && renderCards(transmissionModules)}
      </div>
    </div>
  );
}