// src/components/RatingForm.jsx

import React, { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001';

const RatingForm = ({ storeId, onRatingSubmitted }) => {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');

  const handleRatingChange = (newRating) => {
    setRating(newRating);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem('user'));
    const token = user?.access_token;

    if (!token) {
      setMessage('You must be logged in to submit a rating.');
      return;
    }

    try {
      await axios.post(
        `${API_URL}/ratings/${storeId}`, 
        { rating },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );
      setMessage('Rating submitted successfully!');
      onRatingSubmitted();
    } catch (error) {
      const resMessage =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      setMessage(resMessage);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
      <div>
        {[1, 2, 3, 4, 5].map(star => (
          <span
            key={star}
            onClick={() => handleRatingChange(star)}
            style={{
              cursor: 'pointer',
              fontSize: '24px',
              color: star <= rating ? 'gold' : 'gray',
            }}
          >
            ★
          </span>
        ))}
      </div>
      <button type="submit" style={{ marginTop: '10px' }}>
        Submit Rating
      </button>
      {message && <p style={{ color: 'red', marginTop: '10px' }}>{message}</p>}
    </form>
  );
};

export default RatingForm;