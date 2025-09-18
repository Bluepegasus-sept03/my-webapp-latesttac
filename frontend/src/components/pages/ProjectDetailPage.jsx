import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './ProjectDetailPage.css';

// --- MODULE DEFINITIONS (reuse homepage logic) ---
const MODULES = {
  Hydrology: [
    // Add hydrology modules here if any
  ],
  Civil: [
    {
      section: 'Headworks',
      modules: [
        { id: 'weir', title: 'Weir Design', description: 'Calculate the discharge over a ogee weir based on its geometry and head.' },
        { id: 'settlingbasin', title: 'Settling Basin', description: 'Determine the required surface area and dimensions for a settling basin to remove suspended particles.' },
        { id: 'trashrack', title: 'Trash Rack', description: 'Estimate the hydraulic head loss through a trash rack based on its design parameters.' },
      ]
    },
    {
      section: 'Water Conveyance',
      modules: [
        { id: 'penstock_optimization', title: 'Penstock Pipe Optimization', description: 'Optimize the diameter of the penstock pipe based on flow and material costs.' },
      ]
    },
    {
      section: 'Tunnel',
      modules: [
        { id: 'tunnel_optimization', title: 'Tunnel Diameter Optimization', description: 'Find the most economical tunnel diameter for water conveyance.' },
      ]
    }
  ],
  Hydromechanical: [
    {
      section: 'Hydromechanical Modules',
      modules: [
        { id: 'turbine_selection', title: 'Turbine Selection', description: 'Select the appropriate turbine type based on site conditions.' },
      ]
    }
  ],
  Electromechanical: [
    {
      section: 'Electromechanical Modules',
      modules: [
        { id: 'generator_selection', title: 'Generator Selection', description: 'Size a generator based on power output and operational speed.' },
      ]
    }
  ],
  Transmission: [
    {
      section: 'Transmission Modules',
      modules: [
        { id: 'voltage_selection', title: 'Voltage Selection', description: 'Determine the optimal voltage level for power transmission.' },
        { id: 'loss_calculation', title: 'Loss Calculation', description: 'Calculate I²R losses in transmission lines.' },
        { id: 'conductor_optimization', title: 'Conductor Optimization', description: 'Optimize conductor size based on Kelvin\'s economic law.' },
      ]
    }
  ]
};


export default function ProjectDetailPage() {
  const { id } = useParams();
  const { token } = useAuth();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [moduleData, setModuleData] = useState({});
  const [saveStatus, setSaveStatus] = useState('');
  const [activeTab, setActiveTab] = useState('Civil');
  const [activeSubtopic, setActiveSubtopic] = useState('Headworks');

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    axios.get(`http://127.0.0.1:8000/projects/`, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        const found = res.data.find(p => String(p.id) === String(id));
        setProject(found);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load project.');
        setLoading(false);
      });
  }, [id, token]);

  // Placeholder for loading/saving module data per project
  function handleModuleInput(moduleId, value) {
    setModuleData(prev => ({ ...prev, [moduleId]: value }));
  }

  function handleSave() {
    setSaveStatus('Saving...');
    setTimeout(() => setSaveStatus('Saved!'), 800);
  }

  if (loading) return <div className="project-detail-loading">Loading...</div>;
  if (error) return <div className="project-detail-error">{error}</div>;
  if (!project) return <div className="project-detail-error">Project not found.</div>;

  // --- RENDER MODULE CARDS ---
  const renderModuleCards = (modules) => (
    <div className="project-detail-modules">
      {modules.map(module => (
        <div className="module-card animated-card" key={module.id}>
          <h3>{module.title}</h3>
          <p className="module-desc">{module.description}</p>
        </div>
      ))}
    </div>
  );

  return (
  <div className="project-detail-page page-margins">
      <button className="back-btn" onClick={() => navigate('/projects')}>← Back to Projects</button>
      <h2 className="project-title">{project ? project.name : 'Loading...'}</h2>
      <div className="main-nav-tabs">
        {Object.keys(MODULES).map(tab => (
          <button key={tab} className={`nav-tab ${activeTab === tab ? 'active' : ''}`} onClick={() => setActiveTab(tab)}>{tab === 'Transmission' ? 'Transmission Lines' : tab}</button>
        ))}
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
                <div className="tab-section">
                  <h3 className="category-subheader">Headworks</h3>
                  <div className="project-detail-modules">
                    {MODULES.Civil[0].modules.map(module => (
                      <div key={module.id} className="module-card">
                        <h4>{module.title}</h4>
                        <p className="module-desc">{module.description}</p>
                        {/* Calculation module rendering logic here */}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeSubtopic === 'Water Conveyance' && (
                <div className="tab-section">
                  <h3 className="category-subheader">Water Conveyance</h3>
                  <div className="project-detail-modules">
                    {MODULES.Civil[1].modules.map(module => (
                      <div key={module.id} className="module-card">
                        <h4>{module.title}</h4>
                        <p className="module-desc">{module.description}</p>
                        {/* Calculation module rendering logic here */}
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {activeSubtopic === 'Tunnel' && (
                <div className="tab-section">
                  <h3 className="category-subheader">Tunnel</h3>
                  <div className="project-detail-modules">
                    {MODULES.Civil[2].modules.map(module => (
                      <div key={module.id} className="module-card">
                        <h4>{module.title}</h4>
                        <p className="module-desc">{module.description}</p>
                        {/* Calculation module rendering logic here */}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
        {activeTab === 'Hydromechanical' && (
          <div>
            {MODULES.Hydromechanical.map(section => (
              <div key={section.section} className="tab-section">
                <h3 className="category-subheader">{section.section}</h3>
                <div className="project-detail-modules">
                  {section.modules.map(module => (
                    <div key={module.id} className="module-card">
                      <h4>{module.title}</h4>
                      <p className="module-desc">{module.description}</p>
                      {/* Calculation module rendering logic here */}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Electromechanical' && (
          <div>
            {MODULES.Electromechanical.map(section => (
              <div key={section.section} className="tab-section">
                <h3 className="category-subheader">{section.section}</h3>
                <div className="project-detail-modules">
                  {section.modules.map(module => (
                    <div key={module.id} className="module-card">
                      <h4>{module.title}</h4>
                      <p className="module-desc">{module.description}</p>
                      {/* Calculation module rendering logic here */}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Transmission' && (
          <div>
            {MODULES.Transmission.map(section => (
              <div key={section.section} className="tab-section">
                <h3 className="category-subheader">{section.section}</h3>
                <div className="project-detail-modules">
                  {section.modules.map(module => (
                    <div key={module.id} className="module-card">
                      <h4>{module.title}</h4>
                      <p className="module-desc">{module.description}</p>
                      {/* Calculation module rendering logic here */}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
