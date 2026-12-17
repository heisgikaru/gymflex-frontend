import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../api';

const Register = () => {
    // Added the name state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('client');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();
        setError(''); // Clear old errors
        
        try {
            // Added 'name' to the API payload
            const res = await API.post('/auth/register', { name, email, password, role });
            
            // Save token and user info (which now includes the name)
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data));
            
            // Redirect to dashboard
            navigate('/dashboard');
            
        } catch (err) {
            console.error('Registration Error:', err);
            const backendError = err.response?.data?.message || err.message || 'Server error occurred';
            setError(`Registration failed: ${backendError}`);
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#121212', color: '#fff' }}>
            <div style={{ border: '1px solid #333', padding: '40px', borderRadius: '10px', backgroundColor: '#1e1e1e', width: '100%', maxWidth: '400px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Create GymFlex Account</h2>
                
                {error && (
                    <div style={{ backgroundColor: '#5c1d24', color: '#f8d7da', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center', fontWeight: 'bold' }}>
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    
                    {/* NEW: Name Input Field */}
                    <input 
                        type="text" 
                        placeholder="Full Name (e.g., Mark Gikaru)" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        required 
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    />
                    
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)} 
                        required 
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        value={password} 
                        onChange={(e) => setPassword(e.target.value)} 
                        required 
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    />
                    
                    <select 
                        value={role} 
                        onChange={(e) => setRole(e.target.value)}
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    >
                        <option value="client">Client (Book Gyms)</option>
                        <option value="host">Host (List a Gym)</option>
                    </select>

                    <button 
                        type="submit" 
                        style={{ padding: '12px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}
                    >
                        Register
                    </button>
                </form>
                
                <p style={{ textAlign: 'center', marginTop: '20px' }}>
                    Already have an account? <Link to="/login" style={{ color: '#4da6ff' }}>Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;