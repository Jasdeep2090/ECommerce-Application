import api from './api';

export const getUserOrders = async () => {
    const response = await api.get('/orders');
    return response.data;
};

export const getAllOrders = async () => {
    const response = await api.get('/orders/all');
    return response.data;
};
