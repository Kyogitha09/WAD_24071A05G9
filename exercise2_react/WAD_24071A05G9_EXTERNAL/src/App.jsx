import { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Register from './pages/Register';
import Albums from './pages/Albums';
import Playlist from './pages/Playlist';
import Player from './pages/Player';
import Subscription from './pages/Subscription';

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  const handleLogin = (loggedInUser) => {
    localStorage.setItem('user', JSON.stringify(loggedInUser));
    setUser(loggedInUser);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <div className="container mt-4">
        <Routes>
          <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/albums" />} />
          <Route path="/register" element={!user ? <Register /> : <Navigate to="/albums" />} />
          
          <Route path="/albums" element={user ? <Albums /> : <Navigate to="/login" />} />
          <Route path="/playlist" element={user ? <Playlist /> : <Navigate to="/login" />} />
          <Route path="/player" element={user ? <Player /> : <Navigate to="/login" />} />
          <Route path="/subscription" element={user ? <Subscription /> : <Navigate to="/login" />} />
          
          <Route path="/" element={<Navigate to="/albums" />} />
          <Route path="*" element={<Navigate to="/albums" />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
