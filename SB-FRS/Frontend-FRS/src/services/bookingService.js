import api from './api';

export const bookingService = {
  getAll: async () => {
    const response = await api.get('/bookings');
    return response.data;
  },

  getByUser: async (userId) => {
    const response = await api.get('/bookings/user/' + userId);
    return response.data;
  },

  getById: async (id) => {
    const response = await api.get('/bookings/' + id);
    return response.data;
  },

  create: async (userId, flightId, classType, passengers) => {
    const payload = {
      userId,
      flightId,
      classType,
      passengers
    };
    const response = await api.post('/bookings', payload);
    return response.data;
  },

  cancel: async (id) => {
    const response = await api.delete('/bookings/' + id);
    return response.data;
  }
};
