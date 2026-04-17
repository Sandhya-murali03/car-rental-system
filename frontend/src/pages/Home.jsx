import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaMapMarkedAlt, FaRobot } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl"
      >
        <h1 className="text-tighter text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
          Next-Gen <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-500">Fleet Management</span>
        </h1>
        <p className="text-lg md:text-xl text-text-muted mb-10 leading-relaxed">
          The ultimate platform for car leasing and rentals. Experience strict legal compliance, real-time tracking, and AI-powered violation monitoring.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <Link to="/register" className="px-8 py-3 rounded-full bg-primary hover:bg-blue-600 text-white font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]">
            Get Started
          </Link>
          <Link to="/login" className="px-8 py-3 rounded-full border border-white/20 hover:border-white/40 bg-white/5 backdrop-blur-md text-white font-semibold transition-all">
            Login Now
          </Link>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-8">
        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
            <FaShieldAlt className="text-2xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Legal Compliance</h3>
          <p className="text-text-muted text-sm">Automated white and yellow plate rules enforced globally to ensure audit readiness.</p>
        </motion.div>
        
        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400">
            <FaMapMarkedAlt className="text-2xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Live Tracking</h3>
          <p className="text-text-muted text-sm">Real-time driver updates and location sharing via built-in secure WebSockets.</p>
        </motion.div>

        <motion.div whileHover={{ y: -5 }} className="glass-card p-6 flex flex-col items-center text-center">
          <div className="w-14 h-14 rounded-full bg-purple-500/20 flex items-center justify-center mb-4 text-purple-400">
            <FaRobot className="text-2xl" />
          </div>
          <h3 className="text-xl font-bold mb-2">Smart Alerts</h3>
          <p className="text-text-muted text-sm">System constantly monitors driver inputs and trip types for suspicious activities.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;
