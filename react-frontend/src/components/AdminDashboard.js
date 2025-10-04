import React, { useState, useEffect } from 'react';
import { adminAPI } from '../services/api';
import SortableTable from './SortableTable';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [userList, setUserList] = useState([]);
  const [storeList, setStoreList] = useState([]);
  const [ratingList, setRatingList] = useState([]);
  const [userFilters, setUserFilters] = useState({ name: '', email: '', address: '', role: '' });
  const [storeFilters, setStoreFilters] = useState({ name: '', address: '' });
  const [newUser, setNewUser] = useState({ name: '', email: '', address: '', password: '', role: 'user' });
  const [newStore, setNewStore] = useState({ name: '', email: '', address: '', ownerId: '' });
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [validationErrors, setValidationErrors] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [statsData, users, stores, ratings] = await Promise.all([
          adminAPI.getStats(),
          adminAPI.getUsers(),
          adminAPI.getStores(),
          adminAPI.getRatings()
        ]);
        setStats(statsData);
        setUserList(users);
        setStoreList(stores);
        setRatingList(ratings);
      } catch (error) {
        console.error('Failed to fetch data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredUsers = userList.filter(user =>
    user.name.toLowerCase().includes(userFilters.name.toLowerCase()) &&
    user.email.toLowerCase().includes(userFilters.email.toLowerCase()) &&
    user.address.toLowerCase().includes(userFilters.address.toLowerCase()) &&
    user.role.toLowerCase().includes(userFilters.role.toLowerCase())
  );

  const filteredStores = storeList.map(store => ({
    ...store,
    email: store.owner?.email || '',
    rating: store.avgRating || 0
  })).filter(store =>
    store.name.toLowerCase().includes(storeFilters.name.toLowerCase()) &&
    store.address.toLowerCase().includes(storeFilters.address.toLowerCase())
  );

  const handleDeleteUser = async (id) => {
    try {
      await adminAPI.deleteUser(id);
      setUserList(userList.filter(u => u.id !== id));
    } catch (error) {
      console.error('Failed to delete user:', error);
    }
  };

  const handleDeleteStore = async (id) => {
    try {
      await adminAPI.deleteStore(id);
      setStoreList(storeList.filter(s => s.id !== id));
    } catch (error) {
      console.error('Failed to delete store:', error);
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setValidationErrors({});
    try {
      await adminAPI.addUser(newUser);
      setNewUser({ name: '', email: '', address: '', password: '', role: 'user' });
      // Refresh users
      const users = await adminAPI.getUsers();
      setUserList(users);
    } catch (error) {
      if (error.errors) {
        const errors = {};
        error.errors.forEach(err => {
          errors[err.param] = err.msg;
        });
        setValidationErrors(errors);
      } else {
        setErrorMessage(error.message || 'Failed to add user');
      }
      console.error('Failed to add user:', error);
    }
  };

  const handleAddStore = async (e) => {
    e.preventDefault();
    try {
      await adminAPI.createStore(newStore);
      setNewStore({ name: '', email: '', address: '', ownerId: '' });
      // Refresh stores
      const stores = await adminAPI.getStores();
      setStoreList(stores);
    } catch (error) {
      console.error('Failed to add store:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/');
  };

  return (
    <div style={{ position: 'relative' }}>
      <button onClick={handleLogout} style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: '#fd280cff', color: 'white', border: 'none', padding: '0.5rem 1rem', borderRadius: '4px', cursor: 'pointer', fontSize: '0.9rem', zIndex: 10 }}>Logout</button>
      <div style={{ marginBottom: '2rem' }}>
        <h2>Admin Dashboard</h2>
      </div>
      <div className="stats">
        <div className="stat-card">
          <h4>Users</h4>
          <p>{stats.users}</p>
        </div>
        <div className="stat-card">
          <h4>Stores</h4>
          <p>{stats.stores}</p>
        </div>
        <div className="stat-card">
          <h4>Ratings</h4>
          <p>{stats.ratings}</p>
        </div>
      </div>
      <div className="card">
        <h3>Add New User</h3>
        {errorMessage && <p className="error">{errorMessage}</p>}
        <form onSubmit={handleAddUser}>
          <div className="form-group">
            <label>Name (20-60 characters):</label>
            <input type="text" value={newUser.name} onChange={(e) => setNewUser({ ...newUser, name: e.target.value })} required />
            {validationErrors.name && <p className="error">{validationErrors.name}</p>}
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" value={newUser.email} onChange={(e) => setNewUser({ ...newUser, email: e.target.value })} required />
            {validationErrors.email && <p className="error">{validationErrors.email}</p>}
          </div>
          <div className="form-group">
            <label>Address (max 400 characters):</label>
            <input type="text" value={newUser.address} onChange={(e) => setNewUser({ ...newUser, address: e.target.value })} required />
            {validationErrors.address && <p className="error">{validationErrors.address}</p>}
          </div>
          <div className="form-group">
            <label>Password (8-16 chars, 1 uppercase, 1 special):</label>
            <input type="password" value={newUser.password} onChange={(e) => setNewUser({ ...newUser, password: e.target.value })} required />
            {validationErrors.password && <p className="error">{validationErrors.password}</p>}
          </div>
          <div className="form-group">
            <label>Role:</label>
            <select value={newUser.role} onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}>
              <option value="admin">Admin</option>
              <option value="user">Normal User</option>
              <option value="store_owner">Store Owner</option>
            </select>
            {validationErrors.role && <p className="error">{validationErrors.role}</p>}
          </div>
          <button type="submit" className="btn">Add User</button>
        </form>
      </div>
      <div className="card">
        <h3>User Management</h3>
        <div className="filters">
          <input type="text" placeholder="Filter by Name" value={userFilters.name} onChange={(e) => setUserFilters({ ...userFilters, name: e.target.value })} />
          <input type="text" placeholder="Filter by Email" value={userFilters.email} onChange={(e) => setUserFilters({ ...userFilters, email: e.target.value })} />
          <input type="text" placeholder="Filter by Address" value={userFilters.address} onChange={(e) => setUserFilters({ ...userFilters, address: e.target.value })} />
          <select value={userFilters.role} onChange={(e) => setUserFilters({ ...userFilters, role: e.target.value })}>
            <option value="">All Roles</option>
            <option value="admin">Admin</option>
            <option value="user">Normal User</option>
            <option value="store_owner">Store Owner</option>
          </select>
        </div>
        <div className="table-container">
          <SortableTable
            data={filteredUsers}
            columns={['name', 'email', 'address', 'role']}
            onDelete={handleDeleteUser}
          />
        </div>
      </div>
      <div className="card">
        <h3>Add New Store</h3>
        <form onSubmit={handleAddStore}>
          <div className="form-group">
            <label>Name:</label>
            <input type="text" value={newStore.name} onChange={(e) => setNewStore({ ...newStore, name: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input type="email" value={newStore.email} onChange={(e) => setNewStore({ ...newStore, email: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Address:</label>
            <input type="text" value={newStore.address} onChange={(e) => setNewStore({ ...newStore, address: e.target.value })} required />
          </div>
          <div className="form-group">
            <label>Owner ID:</label>
            <input type="text" value={newStore.ownerId} onChange={(e) => setNewStore({ ...newStore, ownerId: e.target.value })} required />
          </div>
          <button type="submit" className="btn">Add Store</button>
        </form>
      </div>
      <div className="card">
        <h3>Store Management</h3>
        <div className="filters">
          <input type="text" placeholder="Filter by Name" value={storeFilters.name} onChange={(e) => setStoreFilters({ ...storeFilters, name: e.target.value })} />
          <input type="text" placeholder="Filter by Address" value={storeFilters.address} onChange={(e) => setStoreFilters({ ...storeFilters, address: e.target.value })} />
        </div>
        <div className="table-container">
          <SortableTable
            data={filteredStores}
            columns={['name', 'email', 'address', 'rating']}
            onDelete={handleDeleteStore}
          />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
