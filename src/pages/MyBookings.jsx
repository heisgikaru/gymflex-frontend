import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const fetchMyBookings = async () => {
    try {
      const { data } = await API.get('/payments/my-bookings');
      setBookings(data);
      setError('');
    } catch (err) {
      console.error('Error loading bookings:', err);
      setError(err.response?.data?.message || 'Failed to load your bookings.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyBookings();
    const interval = setInterval(fetchMyBookings, 4000);
    return () => clearInterval(interval);
  }, []);

  const getStatusBadge = (booking) => {
    if (booking.hostApprovalStatus === 'APPROVED') {
      return {
        label: 'Approved • Active Pass',
        bg: '#14532d',
        color: '#4ade80',
        border: '#16a34a'
      };
    }
    if (booking.hostApprovalStatus === 'DECLINED') {
      return {
        label: 'Declined • Refund Queued',
        bg: '#450a0a',
        color: '#f87171',
        border: '#dc2626'
      };
    }
    return {
      label: 'Pending Host Approval',
      bg: '#451a03',
      color: '#fbbf24',
      border: '#f59e0b'
    };
  };

  return (
    <div style={{ padding: '24px', backgroundColor: '#121212', color: '#fff', minHeight: '100vh' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ margin: 0 }}>My Gym Passes ({bookings.length})</h2>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              padding: '10px 20px',
              backgroundColor: '#2d2d2d',
              color: '#fff',
              border: '1px solid #444',
              borderRadius: '6px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Back to Dashboard
          </button>
        </div>

        {error && (
          <div style={{ color: '#f8d7da', backgroundColor: '#5c1d24', padding: '12px', borderRadius: '6px', marginBottom: '16px' }}>
            {error}
          </div>
        )}

        {loading ? (
          <p style={{ color: '#aaa' }}>Loading your passes...</p>
        ) : bookings.length === 0 ? (
          <div style={{ backgroundColor: '#1e1e1e', padding: '32px', borderRadius: '10px', border: '1px solid #333', textAlign: 'center' }}>
            <p style={{ color: '#aaa', marginBottom: '16px' }}>You haven't booked any gym passes yet.</p>
            <button
              onClick={() => navigate('/dashboard')}
              style={{
                padding: '12px 24px',
                backgroundColor: '#28a745',
                color: '#fff',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontWeight: 'bold'
              }}
            >
              Explore Gyms
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {bookings.map((booking) => {
              const badge = getStatusBadge(booking);
              return (
                <div
                  key={booking._id}
                  style={{
                    backgroundColor: '#1e1e1e',
                    padding: '20px',
                    borderRadius: '10px',
                    border: '1px solid #333',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '16px'
                  }}
                >
                  <div>
                    <h3 style={{ margin: '0 0 6px 0' }}>
                      {booking.gym?.name || 'Gym Facility'} — {booking.passType}
                    </h3>
                    <p style={{ margin: '0 0 8px 0', color: '#ccc', fontSize: '15px' }}>
                      <strong>Session Date:</strong>{' '}
                      {booking.bookingDate ? new Date(booking.bookingDate).toLocaleDateString() : 'N/A'} •{' '}
                      <strong>Paid:</strong>{' '}
                      <span style={{ color: '#4ade80' }}>KES {booking.amountKES}</span> via{' '}
                      <span style={{ textTransform: 'uppercase', color: '#4da6ff', fontWeight: 'bold' }}>
                        {booking.paymentMethod}
                      </span>
                    </p>
                    <small style={{ color: '#888' }}>
                      Paystack Ref: {booking.paymentReference}
                      {booking.expiresAt && booking.hostApprovalStatus === 'APPROVED' && (
                        <> • Active until {new Date(booking.expiresAt).toLocaleString()}</>
                      )}
                    </small>
                  </div>

                  <div
                    style={{
                      padding: '8px 14px',
                      borderRadius: '999px',
                      backgroundColor: badge.bg,
                      color: badge.color,
                      border: `1px solid ${badge.border}`,
                      fontWeight: 'bold',
                      fontSize: '14px'
                    }}
                  >
                    {badge.label}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;