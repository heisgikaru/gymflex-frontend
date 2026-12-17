import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import CheckoutModal from '../checkoutModal';
import HostApprovalPrompt from '../HostApprovalPrompt';

const Dashboard = () => {
    const [gyms, setGyms] = useState([]);
    const [bookingDate, setBookingDate] = useState('');
    const [checkoutItem, setCheckoutItem] = useState(null);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    // Grab the user profile from Local Storage to check their role
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const fetchGyms = async () => {
        try {
            const res = await API.get('/gyms');
            setGyms(res.data.data || res.data);
        } catch (err) {
            console.error('Error fetching gyms:', err);
            setError('Failed to load gyms.');
        }
    };

    useEffect(() => {
        fetchGyms();
    }, []);

    const handleBook = (gym) => {
        if (!bookingDate) {
            alert('Please select a booking date first!');
            return;
        }
        if (gym.capacityLimit <= 0) {
            alert('This gym is currently at full capacity!');
            return;
        }
        setCheckoutItem({
            gym,
            bookingDate,
            tier: { name: 'Day Pass', price: gym.dayPassPrice }
        });
    };

    const handleDeleteGym = async (gymId) => {
        if (!window.confirm('Are you sure you want to permanently delete this gym?')) return;

        try {
            await API.delete(`/gyms/${gymId}`);
            alert('Gym deleted successfully!');
            fetchGyms();
        } catch (err) {
            console.error('Error deleting gym:', err);
            alert(err.response?.data?.message || 'Failed to delete gym');
        }
    };

    return (
        <div style={{ padding: '20px', backgroundColor: '#121212', color: '#fff', minHeight: '100vh' }}>

            {/* --- HOST APPROVAL PROMPT: Automatically polls & pops up paid bookings --- */}
            {user.role === 'host' && (
                <HostApprovalPrompt onCapacityUpdated={fetchGyms} />
            )}

            {/* --- TOP BAR: Date Picker & Navigation Buttons --- */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <h2 style={{ margin: 0 }}>Select Booking Date:</h2>
                    <input
                        type="date"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', backgroundColor: '#2d2d2d', color: '#fff' }}
                    />
                </div>

                <div style={{ display: 'flex', gap: '15px' }}>
                    {user.role === 'host' && (
                        <button
                            onClick={() => navigate('/add-gym')}
                            style={{ padding: '12px 24px', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}
                        >
                            + List a Gym
                        </button>
                    )}

                    {user.role === 'client' && (
                        <button
                            onClick={() => navigate('/my-bookings')}
                            style={{ padding: '12px 24px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}
                        >
                            My Bookings
                        </button>
                    )}
                </div>
            </div>

            {error && <div style={{ color: '#f8d7da', backgroundColor: '#5c1d24', padding: '10px', borderRadius: '5px', marginBottom: '15px' }}>{error}</div>}

            {/* --- MAIN CONTENT: Map & List --- */}
            <div style={{ display: 'flex', gap: '30px' }}>

                {/* LEFT SIDE: Map */}
                <div style={{ flex: 1, height: '600px', borderRadius: '10px', overflow: 'hidden', border: '1px solid #333' }}>
                    <MapContainer center={[-1.286389, 36.817223]} zoom={12} style={{ height: '100%', width: '100%' }}>
                        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                        {gyms.map(gym => (
                            gym.location?.coordinates && (
                                <Marker key={gym._id} position={[gym.location.coordinates[1], gym.location.coordinates[0]]}>
                                    <Popup>{gym.name}</Popup>
                                </Marker>
                            )
                        ))}
                    </MapContainer>
                </div>

                {/* RIGHT SIDE: Gym Cards */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <h2 style={{ borderBottom: '1px solid #333', paddingBottom: '10px', textAlign: 'center', margin: 0 }}>
                        Nearby Gyms ({gyms.length})
                    </h2>

                    {gyms.map(gym => (
                        <div key={gym._id} style={{ backgroundColor: '#1e1e1e', padding: '25px', borderRadius: '10px', border: '1px solid #333' }}>
                            <h2 style={{ textAlign: 'center', margin: '0 0 10px 0' }}>
                                {gym.name}
                            </h2>

                            <p style={{ textAlign: 'center', color: '#aaa', marginBottom: '25px' }}>{gym.description}</p>

                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '25px', fontSize: '18px' }}>
                                <span><strong>Price:</strong> KES {gym.dayPassPrice}</span>
                                <span><strong>Capacity:</strong> <span style={{ color: '#4da6ff' }}>{gym.capacityLimit} spots</span></span>
                            </div>

                            {user.role === 'client' && (
                                <button
                                    onClick={() => handleBook(gym)}
                                    style={{ width: '100%', padding: '15px', backgroundColor: '#28a745', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '18px' }}
                                >
                                    Book Day Pass
                                </button>
                            )}

                            {user.role === 'host' && (
                                <button
                                    onClick={() => handleDeleteGym(gym._id)}
                                    style={{ width: '100%', padding: '15px', backgroundColor: 'transparent', color: '#dc3545', border: '1px solid #dc3545', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '18px', marginTop: '10px' }}
                                >
                                    Delete Gym
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* --- PAYSTACK CHECKOUT MODAL (M-Pesa & Card) --- */}
            {checkoutItem && (
                <CheckoutModal
                    gym={checkoutItem.gym}
                    selectedTier={checkoutItem.tier}
                    bookingDate={checkoutItem.bookingDate}
                    userEmail={user.email}
                    onClose={() => setCheckoutItem(null)}
                    onSuccess={() => {
                        setCheckoutItem(null);
                        fetchGyms();
                    }}
                />
            )}
        </div>
    );
};

export default Dashboard;