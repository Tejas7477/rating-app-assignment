// src/services/auth.service.js

import axios from 'axios';

const API_URL = 'http://localhost:3001/auth/';

const login = (email, password) => {
  return axios
    .post(API_URL + 'login', {
      email,
      password,
    })
    .then((response) => {
      // If login is successful, store the JWT in local storage
      if (response.data.access_token) {
        localStorage.setItem('user', JSON.stringify(response.data));
      }
      return response.data;
    });
};

const AuthService = {
  login,
};

export default AuthService;