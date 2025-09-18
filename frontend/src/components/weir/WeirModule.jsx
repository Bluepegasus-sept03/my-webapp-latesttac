// In frontend/src/components/weir/WeirModule.jsx

import { useState } from 'react';
import axios from 'axios';

export default function WeirModule() {
  const [formData, setFormData] = useState({
    crest_length: '',
    head_over_crest: '',
    weir_height: '',
    num_piers: '0',
    pier_coeff: '0.01', // Default to pointed-nose piers
    abutment_coeff: '0.1' // Default to rounded abutments
  });
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCalculate = async () => {
    try {
      setError('');
      setResult(null);
      const payload = {
        crest_length: Number(formData.crest_length),
        head_over_crest: Number(formData.head_over_crest),
        weir_height: Number(formData.weir_height),
        num_piers: Number(formData.num_piers),
        pier_coeff: Number(formData.pier_coeff),
        abutment_coeff: Number(formData.abutment_coeff)
      };
      
      const response = await axios.post('http://127.0.0.1:8000/api/weir/calculate-ogee', payload);
      setResult(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Calculation failed. Please check all inputs.');
    }
  };

  return (
    <div className="form-module-card">
      <h3>Ogee Weir Design (IS 6934:1998)</h3>
      
      <div className="input-grid">
        <div className="input-group">
          <label>Gross Crest Length (L, meters)</label>
          <input name="crest_length" type="number" value={formData.crest_length} onChange={handleChange} placeholder="e.g., 50" />
        </div>
        <div className="input-group">
          <label>Design Head over Crest (H, meters)</label>
          <input name="head_over_crest" type="number" value={formData.head_over_crest} onChange={handleChange} placeholder="e.g., 4.5" />
        </div>
        <div className="input-group">
          <label>Weir Height from Riverbed (P, meters)</label>
          <input name="weir_height" type="number" value={formData.weir_height} onChange={handleChange} placeholder="e.g., 10" />
        </div>
        <div className="input-group">
          <label>Number of Piers (N)</label>
          <input name="num_piers" type="number" min="0" value={formData.num_piers} onChange={handleChange} />
        </div>
        <div className="input-group">
          <label>Pier Contraction Coeff. (Kp)</label>
          <select name="pier_coeff" value={formData.pier_coeff} onChange={handleChange}>
            <option value="0.02">Square-nosed piers</option>
            <option value="0.01">Round-nosed piers</option>
            <option value="0.00">Pointed-nose piers</option>
          </select>
        </div>
        <div className="input-group">
          <label>Abutment Contraction Coeff. (Ka)</label>
          <select name="abutment_coeff" value={formData.abutment_coeff} onChange={handleChange}>
            <option value="0.20">Square abutment</option>
            {/* --- THE FIX IS HERE --- */}
            <option value="0.10">Abutment rounded (r &gt; 0.15H)</option>
            {/* --- AND HERE --- */}
            <option value="0.00">Well-rounded abutment (r &gt; 0.5H)</option>
          </select>
        </div>
      </div>

      <button onClick={handleCalculate}>Calculate Weir Performance</button>

      {error && <div className="error">{error}</div>}

      {result && (
        <div className="result">
          <h4>Design Results:</h4>
          <ul>
            <li>Calculated Discharge (Q): <span>{result.discharge_m3_s} m³/s</span></li>
            <li>Effective Crest Length (Le): <span>{result.effective_length_m} m</span></li>
            <li>Coefficient of Discharge (C): <span>{result.discharge_coeff_C}</span></li>
          </ul>

          <div className="result-table-container">
            <h4>Downstream Crest Profile Coordinates (from Apex)</h4>
            <p>Based on X¹·⁸⁵ = 2 * H⁰·⁸⁵ * Y</p>
            <table>
              <thead>
                <tr>
                  <th>X (m)</th>
                  <th>Y (m)</th>
                </tr>
              </thead>
              <tbody>
                {result.profile_coordinates.map((coord, index) => (
                  <tr key={index}>
                    <td>{coord.x}</td>
                    <td>{coord.y}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}