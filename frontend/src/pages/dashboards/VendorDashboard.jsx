import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const VendorDashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    vehicleType: 'WHITE',
    pricingPerKm: ''
  });

  useEffect(() => {
    fetchVehicles();
  }, []);

  async function fetchVehicles() {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      // Getting all vehicles, filter by vendor logic is backend or done here
      // For proper vendor filtering, backend GET /vehicles should check vendor user
      // Assuming GET /api/vehicles returns all right now, filtering on frontend for prototype
      const res = await axios.get('http://localhost:5000/api/vehicles', config);
      setVehicles(res.data.filter(v => v.vendorId?._id === userInfo._id || v.vendorId === userInfo._id));
    } catch (error) {
      console.error(error);
    }
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
      const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.post('http://localhost:5000/api/vehicles', formData, config);
      alert('Vehicle submitted for approval!');
      setFormData({ name: '', vehicleType: 'WHITE', pricingPerKm: '' });
      fetchVehicles();
    } catch (error) {
      console.error(error);
      alert('Error adding vehicle');
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="glass-card p-6 lg:col-span-1 h-fit">
        <h3 className="text-xl font-bold mb-4">Add New Vehicle</h3>
        <form onSubmit={handleAddVehicle} className="space-y-4">
          <div>
            <label className="block text-sm text-text-muted mb-1">Vehicle Model</label>
            <input type="text" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-white" />
          </div>
          <div>
            <label className="block text-sm text-text-muted mb-1">Plate Type</label>
            <select value={formData.vehicleType} onChange={(e) => setFormData({...formData, vehicleType: e.target.value})} className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-white">
              <option value="WHITE">White Plate (Lease Only)</option>
              <option value="YELLOW">Yellow Plate (Commercial)</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-text-muted mb-1">Pricing per Km ($)</label>
            <input type="number" required min="1" value={formData.pricingPerKm} onChange={(e) => setFormData({...formData, pricingPerKm: e.target.value})} className="w-full bg-surface/50 border border-white/10 rounded px-3 py-2 text-white" />
          </div>
          <button className="w-full bg-primary hover:bg-blue-600 text-white font-bold py-2 rounded transition-colors">
            Submit Vehicle
          </button>
        </form>
      </div>

      <div className="glass-card p-6 lg:col-span-2">
        <h3 className="text-xl font-bold mb-4">My Fleet</h3>
        <div className="space-y-3">
          {vehicles.map(v => (
            <motion.div initial={{opacity:0}} animate={{opacity:1}} key={v._id} className="bg-surface/30 p-4 rounded-lg flex items-center justify-between border border-white/5">
              <div>
                <h4 className="font-bold">{v.name}</h4>
                <div className="flex gap-2 mt-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${v.vehicleType === 'WHITE' ? 'bg-gray-200 text-black' : 'bg-yellow-400 text-black'}`}>
                    {v.vehicleType}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-xs font-bold ${v.status === 'Approved' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                    {v.status}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-text-muted">Rate</p>
                <p className="font-bold text-primary">${v.pricingPerKm}/km</p>
              </div>
            </motion.div>
          ))}
          {vehicles.length === 0 && <p className="text-text-muted italic">No vehicles added yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
