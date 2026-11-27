import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1/frs',
});

export default api;
