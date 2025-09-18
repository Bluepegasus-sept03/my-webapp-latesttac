// In frontend/src/components/auth/LoginPage.jsx

import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function LoginPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await login(username, password);
            navigate('/');
        } catch (err) {
            setError('Invalid username or password.');
        }
    };

    return (
        <div className="auth-container">
            <div className="form-module-card">
                {/* --- ADD THIS LOGO CONTAINER --- */}
                <div className="auth-logo-container">
                    <img src="/TAC_hydro.png" alt="TAC Hydro Logo" className="auth-logo-img" />
                </div>
                {/* ----------------------------- */}
                <h3>Login To Hydro Design Suite</h3>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label>Username</label>
                        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit">Login</button>
                </form>
                <p className="auth-switch">Don't have an account? <Link to="/signup">Sign up</Link></p>
            </div>
        </div>
    );
}