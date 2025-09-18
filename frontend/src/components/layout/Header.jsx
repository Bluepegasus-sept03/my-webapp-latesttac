import { useNavigate } from 'react-router-dom';

export default function Header() {
  const navigate = useNavigate();
  return (
    <header className="global-header">
      <img src="/TAC_hydro.png" alt="TAC Hydro Logo" className="logo-img" />
      <h1 className="company-name">Design works</h1>
      <button className="projects-btn" onClick={() => navigate('/projects')}>Projects</button>
    </header>
  );
}