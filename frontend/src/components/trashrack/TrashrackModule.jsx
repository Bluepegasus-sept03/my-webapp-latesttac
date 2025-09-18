import { useState } from 'react';
import axios from 'axios';

export default function TrashrackModule() {
  const [formData, setFormData] = useState({
    flow_velocity: '', bar_thickness: '', bar_spacing: '', shape_factor: '2.42'
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCalculate = async () => {
    try {
      setError(''); setResult(null);
      const response = await axios.post('http://127.0.0.1:8000/api/trashrack/calculate', {
        flow_velocity: Number(formData.flow_velocity),
        bar_thickness: Number(formData.bar_thickness),
        bar_spacing: Number(formData.bar_spacing),
        shape_factor: Number(formData.shape_factor)
      });
      if (response.data.error) { setError(response.data.error); }
      else { setResult(response.data); }
    } catch (err) { setError(err.response?.data?.detail || 'Calculation failed. Check inputs.'); }
  };

  return (
    <div className="form-module-card">
      <h3>Trash Rack Head Loss Calculation</h3>
      <div className="input-group">
        <label>Flow Velocity Through Rack (m/s)</label>
        <input name="flow_velocity" type="number" value={formData.flow_velocity} onChange={handleChange} placeholder="e.g., 0.75" />
      </div>
      <div className="input-group">
        <label>Bar Thickness (mm)</label>
        <input name="bar_thickness" type="number" value={formData.bar_thickness} onChange={handleChange} placeholder="e.g., 10" />
      </div>
      <div className="input-group">
        <label>Clear Spacing Between Bars (mm)</label>
        <input name="bar_spacing" type="number" value={formData.bar_spacing} onChange={handleChange} placeholder="e.g., 25" />
      </div>
      <div className="input-group">
        <label>Bar Shape Factor (K)</label>
        <select name="shape_factor" value={formData.shape_factor} onChange={handleChange}>
          <option value="2.42">Rectangular</option>
          <option value="1.83">Rectangular with semicircular face</option>
          <option value="1.67">Round</option>
          <option value="0.76">Streamlined (airfoil)</option>
        </select>
      </div>
      <button onClick={handleCalculate}>Calculate Head Loss</button>
      {error && <div className="error">{error}</div>}
      {result && (
        <div className="result">
          <h4>Calculated Head Loss: <span>{result.head_loss_m} m</span></h4>
        </div>
      )}
    </div>
  );
}