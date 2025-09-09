import React, { useState } from 'react';
import StoreService from '../services/store.service';

const StoreForm = ({ onStoreCreated }) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');

  const handleCreateStore = (e) => {
    e.preventDefault();
    setMessage('');

    const user = JSON.parse(localStorage.getItem('user'));
    if (!user || !user.access_token) {
      setMessage("Please log in to create a store.");
      return;
    }

    StoreService.createStore(name, address, user.access_token)
      .then((response) => {
        setMessage('Store created successfully!');
        setName('');
        setAddress('');
        if (onStoreCreated) {
          onStoreCreated(response.data);
        }
      })
      .catch((error) => {
        const resMessage =
          (error.response &&
            error.response.data &&
            error.response.data.message) ||
          error.message ||
          error.toString();
        setMessage(resMessage);
      });
  };

  return (
    <div>
      <h3>Create a New Store</h3>
      <form onSubmit={handleCreateStore}>
        <div>
          <label>Store Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Address:</label>
          <input
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            required
          />
        </div>
        <button type="submit">Create Store</button>
      </form>
      {message && <div>{message}</div>}
    </div>
  );
};

export default StoreForm;