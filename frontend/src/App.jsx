import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardRouter from './pages/DashboardRouter';
import Navbar from './components/Navbar';
import Wallet from "./pages/Wallet";
import LiveTracking from './pages/LiveTracking';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen gradient-bg text-text font-sans">
          <Navbar />
          <div className="pt-16 pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <Routes>

              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard/*" element={<DashboardRouter />} />
              <Route path="/tracking/:bookingId" element={<LiveTracking />} />

              {/* ADD THIS */}
              <Route path="/wallet" element={<Wallet />} />

              <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
          </div>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;