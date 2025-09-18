

import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import './ProjectPage.css';

const PROJECT_TYPES = [
  { value: 'ROR', label: 'Run-of-River (ROR)' },
  { value: 'PROR', label: 'Peaking ROR (PROR)' },
  { value: 'Reservoir', label: 'Reservoir' },
];



export default function ProjectPage({ onOpenProject }) {
  const navigate = useNavigate();
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({
    name: '',
    capacity: '',
    location: '',
    type: PROJECT_TYPES[0].value,
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    setLoading(true);
    axios.get('http://127.0.0.1:8000/projects/', {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => setProjects(res.data))
      .catch(() => setProjects([]))
      .finally(() => setLoading(false));
  }, [token]);

  function handleChange(e) {
    let value = e.target.value;
    if (e.target.name === 'capacity') {
      value = value.replace(/[^\d.]/g, '');
    }
    setForm({ ...form, [e.target.name]: value });
  }

  function handleCreate(e) {
    e.preventDefault();
    if (!form.name || !form.capacity || !form.location) {
      setError('All fields are required.');
      return;
    }
    setError('');
    setLoading(true);
    const payload = {
      ...form,
      capacity: parseFloat(form.capacity)
    };
    axios.post('http://127.0.0.1:8000/projects/', payload, {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then(res => {
        setProjects(prev => [...prev, res.data]);
        setForm({ name: '', capacity: '', location: '', type: PROJECT_TYPES[0].value });
      })
      .catch(() => setError('Failed to create project.'))
      .finally(() => setLoading(false));
  }

  return (
    <div className="project-page panel-layout">
      <button className="back-btn" onClick={() => navigate('/')}>← Back</button>
      <div className="panel-grid">
        <div className="project-list-section">
          <h2>Projects</h2>
          {projects.length === 0 ? (
            <div className="empty-list">No projects created yet.</div>
          ) : (
            <ul className="project-list">
              {projects.map(project => (
                <li key={project.id} className="project-list-item">
                  <button className="project-link" onClick={() => navigate(`/projects/${project.id}`)}>
                    <span className="project-title">{project.name}</span>
                    <span className="project-meta">{project.type} &bull; {project.capacity} MW &bull; {project.location}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="project-form-section">
          <h3>Create New Project</h3>
          <form className="project-form" onSubmit={handleCreate}>
            <div className="input-group">
              <label>Project Name</label>
              <input name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Capacity (MW)</label>
              <input name="capacity" value={form.capacity} onChange={handleChange} required type="number" min="0" step="any" />
            </div>
            <div className="input-group">
              <label>Location</label>
              <input name="location" value={form.location} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Type</label>
              <select name="type" value={form.type} onChange={handleChange}>
                {PROJECT_TYPES.map(opt => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
            {error && <div className="form-error">{error}</div>}
            <button type="submit" className="create-btn">Create Project</button>
          </form>
        </div>
      </div>
    </div>
  );
}
