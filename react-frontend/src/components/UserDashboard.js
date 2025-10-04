import React, { useState, useEffect } from 'react';
import { userAPI } from '../services/api';
import { useNavigate } from 'react-router-dom';

const UserDashboard = () => {
  const [search, setSearch] = useState('');
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStores = async () => {
      setLoading(true);
      try {
        const data = await userAPI.getStores(search);
        setStores(data);
      } catch (error) {
        console.error('Failed to fetch stores:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStores();
  }, [search]);

  const handleRating = async (storeId, rating) => {
    try {
      await userAPI.rateStore({ storeId, rating: parseInt(rating) });
      // Refresh stores to update ratings
      const data = await userAPI.getStores(search);
      setStores(data);
    } catch (error) {
      console.error('Failed to submit rating:', error);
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
        <h2>User Dashboard</h2>
        <button onClick={handleLogout} className="btn-secondary">Logout</button>
      </div>
      <div style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          placeholder="Search stores by name or address"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
          style={{
            padding: '0.75rem',
            border: '2px solid #e1e5e9',
            borderRadius: '6px',
            fontSize: '1rem',
            width: '300px',
            transition: 'border-color 0.3s',
            backgroundColor: 'white'
          }}
        />
      </div>
      {loading ? (
        <p>Loading stores...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
          {stores.map(store => (
            <div key={store.id} className="card" style={{ padding: '1.5rem' }}>
              <h3 style={{ marginTop: 0, marginBottom: '0.5rem', color: '#667eea' }}>{store.name}</h3>
              <p style={{ marginBottom: '0.5rem', color: '#666' }}>{store.address}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <strong>Overall Rating:</strong> <span style={{ color: '#667eea', fontSize: '1.2rem' }}>{store.avgRating}/5</span>
                </div>
                <div>
                  <strong>Your Rating:</strong> <span style={{ color: store.userRating > 0 ? '#28a745' : '#6c757d' }}>{store.userRating || 'Not rated'}</span>
                </div>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Rate this store:</label>
                <select
                  value={store.userRating}
                  onChange={(e) => handleRating(store.id, e.target.value)}
                  className="rating-select"
                  style={{
                    padding: '0.5rem',
                    border: '2px solid #e1e5e9',
                    borderRadius: '6px',
                    fontSize: '1rem',
                    backgroundColor: 'white',
                    cursor: 'pointer',
                    minWidth: '120px'
                  }}
                >
                  <option value={0}>Not rated</option>
                  <option value={1}>⭐ 1 Star</option>
                  <option value={2}>⭐⭐ 2 Stars</option>
                  <option value={3}>⭐⭐⭐ 3 Stars</option>
                  <option value={4}>⭐⭐⭐⭐ 4 Stars</option>
                  <option value={5}>⭐⭐⭐⭐⭐ 5 Stars</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
