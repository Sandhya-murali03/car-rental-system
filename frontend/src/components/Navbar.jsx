import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FaCar, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="fixed w-full z-50 glass-card bg-opacity-90 border-b border-white/10 top-0 left-0 rounded-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <FaCar className="text-primary text-2xl" />
            <span className="font-bold text-xl tracking-tight text-white">RideAI</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <>
                <span className="text-sm font-medium text-text-muted">Welcome, {user.name}</span>
                <Link to="/dashboard" className="px-3 py-2 rounded-md text-sm font-medium hover:text-primary transition-colors">
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="bg-secondary/10 text-secondary hover:bg-secondary hover:text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-white hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">Login</Link>
                <Link to="/register" className="bg-primary hover:bg-primary/80 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all">Register</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white hover:text-primary focus:outline-none">
              {isOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-card absolute top-16 left-0 w-full p-4 flex flex-col space-y-4 shadow-xl border-t-0 rounded-t-none">
          {user ? (
            <>
              <span className="text-sm font-medium text-text-muted px-2">Welcome, {user.name}</span>
              <Link to="/dashboard" onClick={() => setIsOpen(false)} className="px-2 py-2 text-white hover:text-primary">Dashboard</Link>
              <button onClick={() => { handleLogout(); setIsOpen(false); }} className="text-left px-2 py-2 text-secondary hover:text-rose-400">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setIsOpen(false)} className="px-2 py-2 text-white hover:text-primary">Login</Link>
              <Link to="/register" onClick={() => setIsOpen(false)} className="px-2 py-2 text-primary font-bold">Register</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
