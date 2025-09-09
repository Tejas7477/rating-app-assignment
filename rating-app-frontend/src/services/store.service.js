import axios from 'axios';

const API_URL = 'http://localhost:3001/stores';

const createStore = (name, address, token) => {
  return axios.post(
    API_URL,
    { name, address },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

const StoreService = {
  createStore,
};

export default StoreService;