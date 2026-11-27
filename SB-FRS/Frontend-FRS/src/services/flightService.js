import api from './api';

export const flightService = {
  getAll: async () => {
    const response = await api.get('/flights');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get('/flights/' + id);
    return response.data;
  },

  search: async (sourceCity, destCity) => {
    const response = await api.get('/flights/search?sourceCity=' + sourceCity + '&destCity=' + destCity);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/flights', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put('/flights/' + id, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete('/flights/' + id);
    return response.data;
  }
};
