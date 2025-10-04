import React from 'react';
import AdminDashboard from './AdminDashboard';
import UserDashboard from './UserDashboard';
import OwnerDashboard from './OwnerDashboard';

const Dashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  if (!user) return <div>Please login</div>;

  switch (user.role) {
    case 'admin':
      return <AdminDashboard />;
    case 'user':
      return <UserDashboard />;
    case 'owner':
      return <OwnerDashboard />;
    default:
      return <div>Invalid role</div>;
  }
};

export default Dashboard;
