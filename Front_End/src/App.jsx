import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import Dashboard from './pages/dashboard'; 

function App() {
  const [user, setUser] = useState(null);

  // This runs when the password matches in LoginForm
  const handleAuth = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <div className="App">
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <LoginForm onLoginSuccess={handleAuth} />
      )}
    </div>
  );
}

export default App;