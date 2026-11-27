import api from './api';

export const airplaneService = {
  getAll: async () => {
    const response = await api.get('/airplanes');
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get('/airplanes/' + id);
    return response.data;
  },

  create: async (data) => {
    const response = await api.post('/airplanes', data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await api.put('/airplanes/' + id, data);
    return response.data;
  },

  delete: async (id) => {
    const response = await api.delete('/airplanes/' + id);
    return response.data;
  }
};
