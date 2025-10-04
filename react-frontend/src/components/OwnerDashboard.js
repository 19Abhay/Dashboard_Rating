import React, { useState, useEffect } from 'react';
import { ownerAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';
import SortableTable from './SortableTable';

const OwnerDashboard = () => {
  const user = JSON.parse(localStorage.getItem('user'));
  const navigate = useNavigate();
  const [ownerStores, setOwnerStores] = useState([]);
  const [ratings, setRatings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showPasswordUpdate, setShowPasswordUpdate] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [stores, storeRatings] = await Promise.all([
          ownerAPI.getMyStores(),
          ownerAPI.getMyStoreRatings()
        ]);
        setOwnerStores(stores);
        setRatings(storeRatings);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const getStoreRatings = (storeId) => {
    return ratings.filter(r => r.storeId === storeId);
  };

  const getAverageRating = (storeId) => {
    const storeRatings = getStoreRatings(storeId);
    if (storeRatings.length === 0) return 0;
    const total = storeRatings.reduce((acc, r) => acc + r.rating, 0);
    return (total / storeRatings.length).toFixed(2);
  };

  const validatePassword = (password) => {
    if (password.length < 8 || password.length > 16) {
      return 'Password must be 8-16 characters long';
    }
    if (!/[A-Z]/.test(password)) {
      return 'Password must contain at least one uppercase letter';
    }
    if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      return 'Password must contain at least one special character';
    }
    return null;
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    setPasswordError('');

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      setPasswordError('New passwords do not match');
      return;
    }

    const validationError = validatePassword(passwordData.newPassword);
    if (validationError) {
      setPasswordError(validationError);
      return;
    }

    try {
      await ownerAPI.updatePassword({
        currentPassword: passwordData.currentPassword,
        newPassword: passwordData.newPassword
      });
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setShowPasswordUpdate(false);
      alert('Password updated successfully!');
    } catch (error) {
      setPasswordError(error.response?.data?.message || 'Failed to update password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Store Owner Dashboard</h2>
        <button onClick={handleLogout} className="btn-secondary">Logout</button>
      </div>
      {ownerStores.map(store => (
        <div key={store.id} style={{ marginBottom: '2rem' }}>
          <h3>{store.name}</h3>
          <p>Average Rating: {getAverageRating(store.id)}</p>
          <h4>Users who rated this store:</h4>
          <SortableTable
            data={getStoreRatings(store.id).map(r => ({
              id: r.id,
              name: r.user ? r.user.name : 'Unknown',
              email: r.user ? r.user.email : 'Unknown',
              rating: r.rating,
            }))}
            columns={['name', 'email', 'rating']}
          />
        </div>
      ))}
      <div style={{ marginTop: '3rem', maxWidth: '400px' }}>
        <h3>Password Update</h3>
        {!showPasswordUpdate ? (
          <button className="btn" onClick={() => setShowPasswordUpdate(true)}>Change Password</button>
        ) : (
          <form onSubmit={handlePasswordUpdate}>
            <div className="form-group">
              <label>Current Password:</label>
              <input
                type="password"
                value={passwordData.currentPassword}
                onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>New Password:</label>
              <input
                type="password"
                value={passwordData.newPassword}
                onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Confirm New Password:</label>
              <input
                type="password"
                value={passwordData.confirmPassword}
                onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
                required
              />
            </div>
            {passwordError && <p className="error">{passwordError}</p>}
            <button type="submit" className="btn" style={{ marginRight: '1rem' }}>Update Password</button>
            <button type="button" className="btn-secondary" onClick={() => { setShowPasswordUpdate(false); setPasswordError(''); }}>Cancel</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default OwnerDashboard;
