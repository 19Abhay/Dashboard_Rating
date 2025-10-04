import React from 'react';
import { useNavigate } from 'react-router-dom';

const Nav = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="nav">
      <h1>Store Rating App</h1>
      {user && (
        <div>
          <span>Welcome, {user.name}</span>
        </div>
      )}
    </nav>
  );
};

export default Nav;
