import api from './api';

export const walletService = {
  getByUser: async (userId) => {
    const response = await api.get('/wallet/user/' + userId);
    return response.data;
  },

  addMoney: async (userId, amount) => {
    const response = await api.put('/wallet/user/' + userId + '/add?amount=' + amount);
    return response.data;
  }
};
