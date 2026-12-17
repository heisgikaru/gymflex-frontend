import React, { useEffect, useState } from 'react';
import API from './api';

const HostApprovalPrompt = ({ onCapacityUpdated }) => {
  const [pendingPasses, setPendingPasses] = useState([]);

  const fetchPending = async () => {
    try {
      const { data } = await API.get('/payments/host/pending');
      setPendingPasses(data);
    } catch (err) {
      console.error('Error fetching host prompts:', err);
    }
  };

  useEffect(() => {
    fetchPending();
    const interval = setInterval(fetchPending, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleRespond = async (passId, action) => {
    try {
      await API.patch(`/payments/host/respond/${passId}`, { action });
      fetchPending();
      if (onCapacityUpdated) onCapacityUpdated();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    }
  };

  if (pendingPasses.length === 0) return null;

  return (
    <div style={{
      border: '2px solid #f59e0b', backgroundColor: '#2b2111', color: '#fff',
      padding: '16px', borderRadius: '8px', marginBottom: '24px'
    }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#fbbf24' }}>
        Incoming Pass Payment Prompts ({pendingPasses.length})
      </h4>
      {pendingPasses.map((pass) => (
        <div key={pass._id} style={{
          background: '#1e1e1e', border: '1px solid #444', padding: '14px',
          borderRadius: '6px', marginTop: '10px', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px'
        }}>
          <div>
            <strong>{pass.user?.name || 'Client'}</strong> paid{' '}
            <strong style={{ color: '#28a745' }}>KES {pass.amountKES}</strong> via{' '}
            <span style={{ textTransform: 'uppercase', fontWeight: 'bold', color: '#4da6ff' }}>
              {pass.paymentMethod}
            </span>
            <br />
            <small style={{ color: '#bbb' }}>
              {pass.passType} • {pass.gym?.name} • Ref: {pass.paymentReference}
            </small>
          </div>
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={() => handleRespond(pass._id, 'APPROVED')}
              style={{ background: '#16a34a', color: '#fff', padding: '10px 14px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Approve & Admit
            </button>
            <button
              onClick={() => handleRespond(pass._id, 'DECLINED')}
              style={{ background: '#dc2626', color: '#fff', padding: '10px 14px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              Decline
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default HostApprovalPrompt;