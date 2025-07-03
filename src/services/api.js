import axios from 'axios';

const username = localStorage.getItem('username');
const password = localStorage.getItem('password');

const api = axios.create({
  baseURL: 'http://localhost:3031/api',
  auth: {
    username: username || '',
    password: password || ''
  }
});

export default api;
