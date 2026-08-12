import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CreatePetitionPage from './pages/CreatePetitionPage';
import PetitionEditorPage from './pages/PetitionEditorPage';
import ArchivePage from './pages/ArchivePage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

export default function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {}
    }
  }, []);

  const handleLoginSuccess = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  const handleCreditUpdate = (newCredits) => {
    if (user) {
      const updated = { ...user, credits: newCredits };
      setUser(updated);
      localStorage.setItem('user', JSON.stringify(updated));
    }
  };

  return (
    <BrowserRouter>
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', justifyContent: 'space-between' }}>
        <div>
          <Navbar user={user} onLogout={handleLogout} />
          <Routes>
            <Route path="/" element={<HomePage user={user} />} />
            <Route path="/create" element={<CreatePetitionPage user={user} onCreditUpdate={handleCreditUpdate} />} />
            <Route path="/editor/:id" element={user ? <PetitionEditorPage /> : <Navigate to="/login" />} />
            <Route path="/archive" element={user ? <ArchivePage /> : <Navigate to="/login" />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/login" element={<LoginPage onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/register" element={<RegisterPage onLoginSuccess={handleLoginSuccess} />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
