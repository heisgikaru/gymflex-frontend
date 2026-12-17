import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const AddGym = () => {
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [dayPassPrice, setDayPassPrice] = useState('');
    const [capacityLimit, setCapacityLimit] = useState('');
    // Defaulting coordinates to Nairobi
    const [lat, setLat] = useState('-1.286389'); 
    const [lng, setLng] = useState('36.817223');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await API.post('/gyms', {
                name,
                description,
                dayPassPrice: Number(dayPassPrice),
                capacityLimit: Number(capacityLimit),
                location: {
                    type: 'Point',
                    // Note: MongoDB GeoJSON requires longitude first, then latitude
                    coordinates: [Number(lng), Number(lat)] 
                }
            });
            
            // Redirect back to the dashboard to see the new gym on the map!
            navigate('/dashboard');
        } catch (err) {
            console.error('Error creating gym:', err);
            setError(err.response?.data?.message || 'Failed to list gym.');
        }
    };

    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', backgroundColor: '#121212', color: '#fff' }}>
            <div style={{ border: '1px solid #333', padding: '40px', borderRadius: '10px', backgroundColor: '#1e1e1e', width: '100%', maxWidth: '500px' }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>List a New Gym</h2>
                
                {error && (
                    <div style={{ backgroundColor: '#5c1d24', color: '#f8d7da', padding: '10px', borderRadius: '5px', marginBottom: '15px', textAlign: 'center', fontWeight: 'bold' }}>
                        {error}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <input 
                        type="text" 
                        placeholder="Gym Name (e.g., Fully Fit)" 
                        value={name} 
                        onChange={(e) => setName(e.target.value)} 
                        required 
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    />
                    <input 
                        type="text" 
                        placeholder="Short Description" 
                        value={description} 
                        onChange={(e) => setDescription(e.target.value)} 
                        required 
                        style={{ padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    />
                    
                    <div style={{ display: 'flex', gap: '15px' }}>
                        <input 
                            type="number" 
                            placeholder="Day Pass Price (KES)" 
                            value={dayPassPrice} 
                            onChange={(e) => setDayPassPrice(e.target.value)} 
                            required 
                            style={{ flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                        />
                        <input 
                            type="number" 
                            placeholder="Capacity Limit" 
                            value={capacityLimit} 
                            onChange={(e) => setCapacityLimit(e.target.value)} 
                            required 
                            style={{ flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                        />
                    </div>

                    <div style={{ display: 'flex', gap: '15px' }}>
                        <input 
                            type="text" 
                            placeholder="Latitude (e.g., -1.286389)" 
                            value={lat} 
                            onChange={(e) => setLat(e.target.value)} 
                            required 
                            style={{ flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                        />
                        <input 
                            type="text" 
                            placeholder="Longitude (e.g., 36.817223)" 
                            value={lng} 
                            onChange={(e) => setLng(e.target.value)} 
                            required 
                            style={{ flex: 1, padding: '12px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                        />
                    </div>

                    <button 
                        type="submit" 
                        style={{ padding: '15px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px', marginTop: '10px' }}
                    >
                        Publish Gym
                    </button>
                    
                    <button 
                        type="button" 
                        onClick={() => navigate('/dashboard')}
                        style={{ padding: '10px', backgroundColor: 'transparent', color: '#aaa', border: '1px solid #444', borderRadius: '5px', cursor: 'pointer', fontSize: '14px' }}
                    >
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddGym;