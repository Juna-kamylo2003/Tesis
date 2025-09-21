import React from 'react';

const ModalAuth = ({ show, onClose, children }) => {
  if (!show) return null;
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      background: 'rgba(0,0,0,0.4)', zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center'
    }}>
      <div style={{
        background: '#fff', borderRadius: 12, padding: 24, minWidth: 350, maxWidth: 400, boxShadow: '0 8px 32px rgba(0,0,0,0.15)', position: 'relative'
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: 8, right: 12, border: 'none', background: 'none', fontSize: 22, color: '#00bcd4', cursor: 'pointer'
        }}>&times;</button>
        {children}
      </div>
    </div>
  );
};

export default ModalAuth;