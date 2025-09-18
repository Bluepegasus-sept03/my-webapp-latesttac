import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const WeirIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" /></svg>;
const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;

export default function Sidebar({ onNavigate, activeModule }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
  // --- REPLACE THE OLD 'modules' ARRAY WITH THIS NEW ONE ---
  const modules = [
    { id: 'home', label: 'Home', icon: <HomeIcon /> },
    { id: 'weir', label: 'Weir Design', icon: <WeirIcon /> },
    { id: 'settlingbasin', label: 'Settling Basin', icon: <WeirIcon /> },
    { id: 'trashrack', label: 'Trash Rack', icon: <WeirIcon /> },
    { id: 'penstock_optimization', label: 'Penstock Optimization', icon: <WeirIcon /> },
    { id: 'tunnel_optimization', label: 'Tunnel Optimization', icon: <WeirIcon /> },
    { id: 'turbine_selection', label: 'Turbine Selection', icon: <WeirIcon /> },
    { id: 'generator_selection', label: 'Generator Selection', icon: <WeirIcon /> },
    { id: 'voltage_selection', label: 'Voltage Selection', icon: <WeirIcon /> },
    { id: 'loss_calculation', label: 'Loss Calculation', icon: <WeirIcon /> },
    { id: 'conductor_optimization', label: 'Conductor Optimization', icon: <WeirIcon /> },
  ];
  
  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        <p className="sidebar-nav-title">Modules</p>
        <ul>
          {modules.map(module => (
            <li key={module.id}>
              <a href="#" className={`nav-link ${activeModule === module.id ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); onNavigate(module.id); }}>
                <span className="nav-icon">{module.icon}</span>
                {module.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-button">Logout</button>
      </div>
    </aside>
  );
} 
