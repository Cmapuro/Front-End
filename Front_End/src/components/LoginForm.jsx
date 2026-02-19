import React, { useState } from 'react';
import './LoginForm.css';

// Added onLoginSuccess as a prop here
const LoginForm = ({ onLoginSuccess }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [systemOnline, setSystemOnline] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleInput = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleExecute = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setError('');

    setTimeout(() => {
      setIsProcessing(false);

      if (isLogin) {
        // Credential Match Logic
        if (formData.email === "admin@robot.com" && formData.password === "123456") {
          onLoginSuccess({ id: "CORE_ADMIN", status: "AUTHORIZED" }); 
        } else {
          setError("CRITICAL_ERROR: ACCESS_DENIED_INVALID_CREDENTIALS");
        }
      } else {
        // Registration Logic
        if (formData.password !== formData.confirmPassword) {
          setError("ERROR: VERIFY_KEY_MISMATCH");
        } else {
          onLoginSuccess({ id: formData.email.split('@')[0].toUpperCase(), status: "NEW_UNIT" });
        }
      }
    }, 1500);
  };

  return (
    <div className="login-container">
      <div className="gear" style={{ width: '400px', height: '400px', top: '-10%', left: '-5%' }}></div>
      <div className="login-card" onMouseEnter={() => setSystemOnline(true)}>
        <div className="system-status">
          <span>STATUS: {isProcessing ? 'SCANNING...' : (systemOnline ? 'ONLINE' : 'STANDBY')}</span>
        </div>
        
        <h2>{isLogin ? 'CORE_LOGIN' : 'INIT_UNIT'}</h2>

        {error && <div className="error-text">{error}</div>}

        <form onSubmit={handleExecute}>
          <div className="input-group">
            <input name="email" type="email" placeholder="[ USER_ID ]" value={formData.email} onChange={handleInput} required />
          </div>
          <div className="input-group">
            <input name="password" type="password" placeholder="[ ACCESS_KEY ]" value={formData.password} onChange={handleInput} required />
          </div>
          {!isLogin && (
            <div className="input-group" style={{ animation: 'scanIn 0.5s ease-out' }}>
              <input name="confirmPassword" type="password" placeholder="[ VERIFY_KEY ]" value={formData.confirmPassword} onChange={handleInput} required />
            </div>
          )}
          <button type="submit" className="login-button" disabled={isProcessing}>
            {isProcessing ? 'AUTHENTICATING...' : (isLogin ? 'EXECUTE' : 'ASSEMBLE')}
          </button>
        </form>

        <p className="toggle-link" onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? '> NEW UNIT REGISTRATION' : '> RETURN TO CORE'}
        </p>
      </div>
    </div>
  );
};

export default LoginForm;