import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';

const AdminDashboard = () => {
  const [vehicles, setVehicles] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Simulation Data for Charts
  const revenueData = [
    { name: 'Mon', revenue: 4000 },
    { name: 'Tue', revenue: 3000 },
    { name: 'Wed', revenue: 2000 },
    { name: 'Thu', revenue: 2780 },
    { name: 'Fri', revenue: 1890 },
    { name: 'Sat', revenue: 2390 },
    { name: 'Sun', revenue: 3490 },
  ];

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        
        // Parallel requests
        const [vehiclesRes, bookingsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/vehicles', config),
          axios.get('http://localhost:5000/api/bookings', config).catch(() => ({ data: [] }))
        ]);

        setVehicles(vehiclesRes.data);
        setBookings(bookingsRes.data);
      } catch (error) {
        console.error('Error fetching admin data', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAdminData();
  }, []);

  const handleApprove = async (id) => {
    try {
      const userInfo = JSON.parse(localStorage.getItem('userInfo'));
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
      await axios.put(`http://localhost:5000/api/vehicles/${id}/status`, { status: 'Approved' }, config);
      setVehicles(vehicles.map(v => v._id === id ? { ...v, status: 'Approved' } : v));
    } catch (error) {
      console.error(error);
      alert('Failed to approve vehicle');
    }
  }

  if (loading) return <div>Loading Admin Dashboard...</div>;

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Admin Dashboard</h2>
      
      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { title: 'Total Vehicles', val: vehicles.length, color: 'text-blue-400' },
          { title: 'Total Bookings', val: bookings.length, color: 'text-emerald-400' },
          { title: 'Pending Approvals', val: vehicles.filter(v => v.status === 'Pending').length, color: 'text-yellow-400' },
          { title: 'Violations', val: 0, color: 'text-rose-400' } // Simulation
        ].map((m, i) => (
          <motion.div key={i} whileHover={{ scale: 1.02 }} className="glass-card p-6 flex flex-col">
            <span className="text-text-muted text-sm font-medium">{m.title}</span>
            <span className={`text-4xl font-bold mt-2 ${m.color}`}>{m.val}</span>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts */}
        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="text-xl font-bold mb-4">Revenue Analytics (Last 7 Days)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer>
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }} />
                <Bar dataKey="revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pending Approvals Table */}
        <div className="glass-card p-6">
          <h3 className="text-xl font-bold mb-4">Pending Vehicles</h3>
          <div className="space-y-4">
            {vehicles.filter(v => v.status === 'Pending').map(vehicle => (
              <div key={vehicle._id} className="bg-surface/50 p-4 rounded-lg flex justify-between items-center border border-white/5">
                <div>
                  <p className="font-bold">{vehicle.name}</p>
                  <p className="text-xs text-text-muted mt-1">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold ${vehicle.vehicleType === 'WHITE' ? 'bg-white text-black' : 'bg-yellow-400 text-black'}`}>
                      {vehicle.vehicleType}
                    </span>
                  </p>
                </div>
                <button 
                  onClick={() => handleApprove(vehicle._id)}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white text-sm px-3 py-1 rounded transition-colors"
                >
                  Approve
                </button>
              </div>
            ))}
            {vehicles.filter(v => v.status === 'Pending').length === 0 && (
              <p className="text-text-muted text-sm italic">No pending approvals.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
