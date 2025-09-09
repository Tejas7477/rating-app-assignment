// src/pages/AdminDashboard.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    setMessage('');
    const user = JSON.parse(localStorage.getItem('user'));
    const token = user?.access_token;
    
    if (!token) {
        setMessage('Please log in.');
        return;
    }

    const fetchData = async () => {
      try {
        // Fetch all users
        const usersResponse = await axios.get(`${API_URL}/users`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(usersResponse.data);

        // Fetch all stores
        const storesResponse = await axios.get(`${API_URL}/stores`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        setStores(storesResponse.data);

      } catch (error) {
        const resMessage =
          (error.response && error.response.data && error.response.data.message) ||
          error.message ||
          error.toString();
        setMessage(resMessage);
      }
    };

    fetchData();
  }, []);

  if (message) {
    return <div>{message}</div>;
  }

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Total Users: {users.length}</p>
      <p>Total Stores: {stores.length}</p>
      <hr />
      
      <h3>All Users</h3>
      <ul>
        {users.map(user => (
          <li key={user.id}>{user.email} ({user.role})</li>
        ))}
      </ul>
      
      <h3>All Stores</h3>
      <ul>
        {stores.map(store => (
          <li key={store.id}>{store.name} - {store.address}</li>
        ))}
      </ul>
    </div>
  );
};

export default AdminDashboard;