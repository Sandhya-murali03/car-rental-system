import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// Placeholder dashboards
import AdminDashboard from './dashboards/AdminDashboard';
import VendorDashboard from './dashboards/VendorDashboard';
import UserDashboard from './dashboards/UserDashboard';
import DriverDashboard from './dashboards/DriverDashboard';

const DashboardRouter = () => {
  const { user } = useContext(AuthContext);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Common Sidebar or Layout could be added here
  return (
    <div className="w-full">
      <Routes>
        <Route path="/" element={
          user.role === 'Admin' ? <AdminDashboard /> :
          user.role === 'Vendor' ? <VendorDashboard /> :
          user.role === 'User' ? <UserDashboard /> :
          <DriverDashboard />
        } />
      </Routes>
    </div>
  );
};

export default DashboardRouter;
