import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import RatingForm from '../components/RatingForm';

const API_URL = 'http://localhost:3001';

const StorePage = () => {
  const { storeId } = useParams();
  const [store, setStore] = useState(null);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  // useCallback is used here to memoize the function, which prevents
  // the linter warning about a missing dependency in the useEffect hook.
  const fetchStoreAndRatings = useCallback(async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_URL}/stores/${storeId}`);
      setStore(response.data);
      setMessage('');
    } catch (error) {
      const resMessage =
        (error.response && error.response.data && error.response.data.message) ||
        error.message ||
        error.toString();
      setMessage(resMessage);
      setStore(null);
    } finally {
      setLoading(false);
    }
  }, [storeId]);

  useEffect(() => {
    fetchStoreAndRatings();
  }, [fetchStoreAndRatings]);

  const handleRatingSubmitted = () => {
    fetchStoreAndRatings();
  };

  if (loading) return <div>Loading...</div>;
  if (message) return <div>Error: {message}</div>;
  if (!store) return <div>Store not found.</div>;

  return (
    <div style={{ padding: '20px' }}>
      <h1>{store.name}</h1>
      <p>Address: {store.address}</p>
      <p>Average Rating: {store.averageRating}</p>
      
      <hr />
      
      <h2>Ratings</h2>
      {store.ratings.length > 0 ? (
        <ul>
          {store.ratings.map(rating => (
            <li key={rating.id}>
              <strong>{rating.user}</strong>: {rating.rating} stars
            </li>
          ))}
        </ul>
      ) : (
        <p>No ratings yet. Be the first to rate this store!</p>
      )}

      <hr />
      
      <h2>Submit a Rating</h2>
      <RatingForm storeId={storeId} onRatingSubmitted={handleRatingSubmitted} />
    </div>
  );
};

export default StorePage;