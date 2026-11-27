import api from './api';

export const airportService = {
  getAll: async () => {
    const response = await api.get('/airports');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get('/airports/' + id);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/airports', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put('/airports/' + id, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete('/airports/' + id);
    return response.data;
  }
};
