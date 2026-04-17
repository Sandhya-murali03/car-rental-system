import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';

const DriverDashboard = () => {
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [socket, setSocket] = useState(null);
  const [isTracking, setIsTracking] = useState(false);



  const fetchDriverStatus = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const res = await axios.get('http://localhost:5000/api/driver', config);
      setDriver(res.data);
    } catch (error) {
      if (error.response?.status === 404) {
        // Automatically register as driver profile if not exists for prototype simplicity
        registerDriver();
      }
    } finally {
      setLoading(false);
    }
  };

  const registerDriver = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post('http://localhost:5000/api/driver', { licenseUrl: 'demo-license.pdf' }, config);
      fetchDriverStatus();
    } catch (error) {
      console.error(error);
    }
  };

  const toggleAvailability = async () => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const res = await axios.put('http://localhost:5000/api/driver/availability', {}, config);
      setDriver({ ...driver, isAvailable: res.data.isAvailable });
    } catch (error) {
      alert(error.response?.data?.message || 'Error toggling availability');
    }
  };

  const startTracking = () => {
    if (!driver?.currentBookingId) return alert('No active booking assigned!');
    setIsTracking(true);
    socket.emit('join_tracking', driver.currentBookingId._id);
    
    // Simulate sending location every 5 seconds
    window.trackingInterval = setInterval(() => {
      const lat = 12.9716 + (Math.random() * 0.01);
      const lng = 77.5946 + (Math.random() * 0.01);
      socket.emit('send_location', { bookingId: driver.currentBookingId._id, lat, lng });
      console.log('Sending location...', { lat, lng });
    }, 5000);
  };

  const stopTracking = () => {
    setIsTracking(false);
    clearInterval(window.trackingInterval);
  };

  useEffect(() => {
    fetchDriverStatus();
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);
    return () => newSocket.close();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="glass-card p-6">
        <h2 className="text-2xl font-bold mb-4">Driver Interface</h2>
        
        {driver?.status === 'Pending' && (
          <div className="bg-yellow-500/20 text-yellow-200 p-4 rounded mb-4">
            Your driver profile is pending Admin approval. Currently using demo mode.
          </div>
        )}

        <div className="flex items-center justify-between mb-6 bg-surface/50 p-4 rounded-lg border border-white/5">
          <div>
            <p className="text-sm text-text-muted">Current Status</p>
            <p className={`font-bold text-lg ${driver?.isAvailable ? 'text-emerald-400' : 'text-rose-400'}`}>
              {driver?.isAvailable ? 'Available for Rides' : 'Offline / Busy'}
            </p>
          </div>
          <button 
            onClick={toggleAvailability}
            className={`px-4 py-2 rounded font-bold transition-all ${driver?.isAvailable ? 'bg-rose-500 hover:bg-rose-600 text-white' : 'bg-emerald-500 hover:bg-emerald-600 text-white'}`}
          >
            Go {driver?.isAvailable ? 'Offline' : 'Online'}
          </button>
        </div>

        {driver?.currentBookingId ? (
          <div className="bg-blue-500/10 border border-blue-500/20 p-5 rounded-xl">
            <h3 className="font-bold text-lg text-blue-400 mb-2">Active Assigned Trip</h3>
            <p className="text-sm text-white mb-4">Booking ID: {driver.currentBookingId._id}</p>
            
            <div className="flex gap-4">
              {!isTracking ? (
                <button onClick={startTracking} className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded font-bold transition-colors">Start Tracking Broadcast</button>
              ) : (
                <button onClick={stopTracking} className="bg-rose-500 hover:bg-rose-600 text-white px-4 py-2 rounded font-bold transition-colors">Stop Broadcoasting</button>
              )}
            </div>
          </div>
        ) : (
          <div className="text-center p-8 bg-surface/30 rounded-xl border border-white/5 border-dashed">
            <p className="text-text-muted">No active trips assigned at the moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DriverDashboard;
