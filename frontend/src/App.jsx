import React, { useState } from 'react'
import Signup from './components/Signup/Signup'
import Login from './components/Login/Login'
import './App.css'

function App() {
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div>
      {showLogin ? (
        <Login switchToSignup={() => setShowLogin(false)} />
      ) : (
        <Signup switchToLogin={() => setShowLogin(true)} />
      )}
    </div>
  );
}

export default App;
