import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom'; // Import the Link component

const API_URL = 'http://localhost:3001/stores';

const StoreList = () => {
  const [stores, setStores] = useState([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const token = user ? user.access_token : null;

    if (token) {
      axios.get(API_URL, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      .then(response => {
        setStores(response.data);
      })
      .catch(error => {
        const resMessage =
          (error.response && error.response.data && error.response.data.message) ||
          error.message ||
          error.toString();
        setMessage(resMessage);
        console.error("Failed to fetch stores:", resMessage);
      });
    }
  }, []);

  return (
    <div>
      <h2>Stores</h2>
      {message && <div style={{ color: 'red' }}>{message}</div>}
      {stores.length > 0 ? (
        <ul>
          {stores.map(store => (
            <li key={store.id}>
              {/* This is the new Link component */}
              <Link to={`/store/${store.id}`}> 
                <h3>{store.name}</h3>
              </Link>
              <p>{store.address}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No stores found.</p>
      )}
    </div>
  );
};

export default StoreList;