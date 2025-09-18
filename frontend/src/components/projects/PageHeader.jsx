import { Link } from 'react-router-dom';

export default function PageHeader({ title, subtitle, showButton = false }) {
  return (
    <div className="page-header">
      <div>
        <h2 className="page-title">{title}</h2>
        <p className="page-subtitle">{subtitle}</p>
      </div>
      {showButton && (
        <Link to="/projects/new" className="action-button">
          Create Project
        </Link>
      )}
    </div>
  );
}


