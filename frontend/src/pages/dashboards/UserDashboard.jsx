import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaWallet, FaCarAlt } from 'react-icons/fa';

const UserDashboard = () => {
  const [wallet, setWallet] = useState(0);
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [amount, setAmount] = useState('');
  
  // Booking Form State
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [tripType, setTripType] = useState('LOCAL');
  const [driverOption, setDriverOption] = useState(false);
  const [bookingError, setBookingError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      
      const [walletRes, vehiclesRes, bookingsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/wallet', config).catch(() => ({ data: { balance: 0 } })),
        axios.get('http://localhost:5000/api/vehicles?isAvailable=true', config),
        axios.get('http://localhost:5000/api/bookings/mine', config).catch(() => ({ data: [] }))
      ]);

      setWallet(walletRes.data.balance);
      // Only show approved available vehicles
      setVehicles(vehiclesRes.data.filter(v => v.status === 'Approved' && v.isAvailable));
      setBookings(bookingsRes.data);
    } catch (error) {
      console.error(error);
    }
  };

  const addFunds = async (e) => {
    e.preventDefault();
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      const res = await axios.post('http://localhost:5000/api/wallet', { amount: Number(amount) }, config);
      setWallet(res.data.balance);
      setAmount('');
      alert('Funds added successfully!');
    } catch {
      alert('Error adding funds');
    }
  };

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingError('');
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      
      const estimatedCost = selectedVehicle.pricingPerKm * 10; // Dummy fixed 10km cost for demo
      
      await axios.post('http://localhost:5000/api/bookings', {
        vehicleId: selectedVehicle._id,
        tripType,
        driverOption,
        estimatedCost
      }, config);

      alert('Booking successful!');
      setSelectedVehicle(null);
      fetchData(); // Refresh UI
    } catch (error) {
      setBookingError(error.response?.data?.message || 'Booking failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Wallet Section */}
        <div className="glass-card p-6 bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/20 shadow-[0_0_20px_rgba(59,130,246,0.1)]">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-3 bg-blue-500/20 rounded-full text-blue-400"><FaWallet className="text-xl" /></div>
            <div>
              <h3 className="text-text-muted text-sm font-bold">My Wallet Data</h3>
              <p className="text-3xl font-bold text-white">${wallet}</p>
            </div>
          </div>
          <form onSubmit={addFunds} className="flex gap-2">
            <input type="number" min="1" required value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount" className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-white text-sm" />
            <button type="submit" className="bg-primary hover:bg-blue-600 text-white px-4 py-2 rounded text-sm font-bold transition-colors shadow-[0_0_10px_rgba(59,130,246,0.4)]">Top Up</button>
          </form>
        </div>

        {/* My Bookings */}
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-xl font-bold mb-4">My Bookings</h3>
          <div className="space-y-3 overflow-y-auto max-h-[200px] pr-2">
            {bookings.map(b => (
              <div key={b._id} className="bg-surface/30 p-3 rounded-lg border border-white/5 flex justify-between items-center">
                <div>
                  <p className="font-bold text-sm">Trip: {b.tripType}</p>
                  <p className="text-xs text-text-muted">Status: <span className="text-emerald-400">{b.status}</span></p>
                </div>
                <div className="text-right flex flex-col items-end gap-1">
                  <p className="text-sm font-bold text-primary">${b.totalCost}</p>
                  <Link to={`/tracking/${b._id}`} className="text-[10px] bg-blue-500/20 text-blue-400 hover:text-white px-2 py-1 rounded transition-colors text-center w-fit">
                    Track Ride
                  </Link>
                </div>
              </div>
            ))}
            {bookings.length === 0 && <p className="text-text-muted text-sm italic">No bookings yet.</p>}
          </div>
        </div>
      </div>

      {/* Available Vehicles Container */}
      <h3 className="text-2xl font-bold mt-8 mb-4">Available Vehicles</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map(v => (
          <motion.div whileHover={{ y: -5 }} key={v._id} className="glass-card overflow-hidden">
            <div className="h-32 bg-gradient-to-tr from-slate-800 to-slate-700 flex items-center justify-center border-b border-white/10">
              <FaCarAlt className="text-4xl text-slate-500" />
            </div>
            <div className="p-5">
              <h4 className="text-lg font-bold mb-1">{v.name}</h4>
              <div className="flex gap-2 mb-4">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${v.vehicleType === 'WHITE' ? 'bg-gray-200 text-black' : 'bg-yellow-400 text-black'}`}>
                  {v.vehicleType === 'WHITE' ? 'White Plate (Lease)' : 'Yellow Plate (Comm)'}
                </span>
              </div>
              <p className="text-sm text-text-muted mb-4 opacity-80">Rate: <span className="text-primary font-bold">${v.pricingPerKm}/km</span></p>
              
              <button onClick={() => setSelectedVehicle(v)} className="w-full bg-white/10 hover:bg-white/20 text-white font-semibold py-2 rounded transition-colors text-sm border border-white/10 hover:border-white/30">
                Book Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Booking Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="glass-card w-full max-w-md p-6 relative">
            <button onClick={() => { setSelectedVehicle(null); setBookingError(''); }} className="absolute top-4 right-4 text-text-muted hover:text-white">✕</button>
            <h2 className="text-2xl font-bold mb-4">Book {selectedVehicle.name}</h2>
            
            {bookingError && <div className="bg-red-500/20 border border-red-500/50 text-red-200 p-3 rounded mb-4 text-sm">{bookingError}</div>}
            
            <form onSubmit={handleBook} className="space-y-4">
              <div>
                <label className="block text-sm text-text-muted mb-1">Trip Type</label>
                <select value={tripType} onChange={(e) => setTripType(e.target.value)} className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-white">
                  <option value="LOCAL">Local</option>
                  <option value="CITY">City Leasing</option>
                  <option value="OUTSTATION">Outstation</option>
                </select>
                {selectedVehicle.vehicleType === 'WHITE' && tripType === 'OUTSTATION' && (
                  <p className="text-rose-400 text-xs mt-1">Warning: White plates cannot be used for outstation.</p>
                )}
              </div>
              
              <div className="flex items-center gap-2">
                <input type="checkbox" id="driver" checked={driverOption} onChange={(e) => setDriverOption(e.target.checked)} className="rounded bg-surface border-white/10" />
                <label htmlFor="driver" className="text-sm">Include Driver</label>
              </div>
              {selectedVehicle.vehicleType === 'WHITE' && driverOption && (
                <p className="text-rose-400 text-xs mt-1">Warning: White plates require self-drive.</p>
              )}

              <div className="bg-blue-500/10 p-3 rounded border border-blue-500/20 mt-4">
                <p className="text-sm flex justify-between"><span>Estimated Cost (10km default):</span> <span className="font-bold">${selectedVehicle.pricingPerKm * 10}</span></p>
                <p className="text-sm flex justify-between mt-1"><span>Current Wallet Balance:</span> <span className="font-bold">${wallet}</span></p>
              </div>

              <button type="submit" className="w-full bg-primary hover:bg-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.3)] text-white font-bold py-2 rounded transition-all mt-4">
                Confirm Booking
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
