import React, { useState } from 'react';
import PaystackPop from '@paystack/inline-js';
import API from './api';

const PUBLIC_KEY = import.meta.env.VITE_PAYSTACK_PUBLIC_KEY;

const CheckoutModal = ({ gym, selectedTier, bookingDate, userEmail, onClose, onSuccess }) => {
  const [paymentMethod, setPaymentMethod] = useState('mpesa');
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const handlePayment = () => {
    setLoading(true);
    setStatusMsg('Opening Paystack checkout...');

    const popup = new PaystackPop();
    popup.newTransaction({
      key: PUBLIC_KEY,
      email: userEmail || 'client@gymflex.co.ke',
      amount: Math.round(selectedTier.price * 100), // KES to cents
      currency: 'KES',
      channels: paymentMethod === 'mpesa' ? ['mobile_money'] : ['card'],
      metadata: {
        gymId: gym._id,
        passType: selectedTier.name,
        bookingDate,
        paymentMethod
      },
      onSuccess: async (transaction) => {
        try {
          setStatusMsg('Payment verified! Sending prompt to Gym Host...');
          const { data } = await API.post('/payments/verify', {
            reference: transaction.reference,
            gymId: gym._id,
            passType: selectedTier.name,
            bookingDate,
            amountKES: selectedTier.price,
            paymentMethod
          });

          setLoading(false);
          alert('Payment confirmed! Prompt sent to the Gym Host for approval.');
          if (onSuccess) onSuccess(data.pass);
        } catch (err) {
          setLoading(false);
          setStatusMsg(err.response?.data?.message || 'Verification failed.');
        }
      },
      onCancel: () => {
        setLoading(false);
        setStatusMsg('Payment cancelled.');
      }
    });
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.75)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999
    }}>
      <div style={{
        background: '#1e1e1e', color: '#fff', border: '1px solid #444',
        padding: '24px', borderRadius: '10px', width: '90%', maxWidth: '420px'
      }}>
        <h3 style={{ marginTop: 0 }}>Book {selectedTier.name} — {gym.name}</h3>
        <p style={{ color: '#ccc' }}>Date: <strong>{bookingDate}</strong></p>
        <p style={{ fontSize: '18px' }}>Total: <strong style={{ color: '#28a745' }}>KES {selectedTier.price}</strong></p>

        <div style={{ display: 'flex', gap: '10px', margin: '18px 0' }}>
          <button
            type="button"
            onClick={() => setPaymentMethod('mpesa')}
            style={{
              flex: 1, padding: '12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
              background: paymentMethod === 'mpesa' ? '#16a34a' : '#333',
              color: '#fff', fontWeight: 'bold'
            }}
          >
            M-Pesa
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            style={{
              flex: 1, padding: '12px', borderRadius: '6px', border: 'none', cursor: 'pointer',
              background: paymentMethod === 'card' ? '#2563eb' : '#333',
              color: '#fff', fontWeight: 'bold'
            }}
          >
            Debit / Credit Card
          </button>
        </div>

        {statusMsg && <p style={{ color: '#4da6ff', fontWeight: 'bold' }}>{statusMsg}</p>}

        <div style={{ display: 'flex', gap: '10px', marginTop: '18px' }}>
          <button
            onClick={handlePayment}
            disabled={loading}
            style={{
              flex: 1, padding: '12px', background: '#28a745', color: '#fff',
              border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold'
            }}
          >
            {loading ? 'Processing...' : `Pay KES ${selectedTier.price}`}
          </button>
          <button
            onClick={onClose}
            style={{
              padding: '12px 18px', background: '#444', color: '#fff',
              border: 'none', borderRadius: '6px', cursor: 'pointer'
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;