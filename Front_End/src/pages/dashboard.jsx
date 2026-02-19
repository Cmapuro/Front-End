import React from 'react';
import '../components/LoginForm.css'; // Use your robot theme

const Dashboard = ({ user, onLogout }) => {
  return (
    <div className="login-container">
      <div className="login-card dashboard-ui" style={{ maxWidth: '600px' }}>
        <div className="scanline"></div>
        <h2 style={{ color: 'var(--robot-blue)' }}>CORE_INTERFACE: {user.id}</h2>
        
        <div className="stats-grid">
          <div className="stat-box"><h3>98%</h3><p>CPU_LOAD</p></div>
          <div className="stat-box"><h3>STABLE</h3><p>NEURAL_LINK</p></div>
        </div>

        <div className="data-log">
          <p> SESSION_ESTABLISHED</p>
          <p> WELCOME_BACK_OPERATOR</p>
        </div>

        <button onClick={onLogout} className="login-button logout-btn">
          TERMINATE_SESSION
        </button>
      </div>
    </div>
  );
};

export default Dashboard;