import { useState } from 'react';
import axios from 'axios';

export default function SettlingBasinModule() {
  const [formData, setFormData] = useState({ flow_rate: '', particle_diameter: '' });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCalculate = async () => {
    try {
      setError(''); setResult(null);
      const response = await axios.post('http://127.0.0.1:8000/api/settlingbasin/calculate', {
        flow_rate: Number(formData.flow_rate),
        particle_diameter: Number(formData.particle_diameter)
      });
      if (response.data.error) { setError(response.data.error); }
      else { setResult(response.data); }
    } catch (err) { setError(err.response?.data?.detail || 'Calculation failed. Check inputs.'); }
  };

  return (
    <div className="form-module-card">
      <h3>Settling Basin Sizing</h3>
      <div className="input-group">
        <label>Design Flow Rate (m³/s)</label>
        <input name="flow_rate" type="number" value={formData.flow_rate} onChange={handleChange} placeholder="e.g., 5.0" />
      </div>
      <div className="input-group">
        <label>Smallest Particle Diameter to Remove (mm)</label>
        <input name="particle_diameter" type="number" value={formData.particle_diameter} onChange={handleChange} placeholder="e.g., 0.2" />
      </div>
      <button onClick={handleCalculate}>Calculate Dimensions</button>
      {error && <div className="error">{error}</div>}
      {result && (
        <div className="result">
          <h4>Results:</h4>
          <ul>
            <li>Particle Settling Velocity: <span>{result.settling_velocity_m_s} m/s</span></li>
            <li>Required Surface Area: <span>{result.required_surface_area_m2} m²</span></li>
            <li>Suggested Width (L=3W): <span>{result.suggested_width_m} m</span></li>
            <li>Suggested Length (L=3W): <span>{result.suggested_length_m} m</span></li>
          </ul>
        </div>
      )}
    </div>
  );
}