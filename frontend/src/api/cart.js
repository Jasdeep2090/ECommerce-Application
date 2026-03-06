import api from './api';

export const getCartItems = async () => {
    const response = await api.get('/cart');
    return response.data;
};

export const addToCart = async (productId, quantity = 1) => {
    const response = await api.post(`/cart/add/${productId}`, null, {
        params: { quantity }
    });
    return response.data;
};

export const removeFromCart = async (itemId) => {
    const response = await api.delete(`/cart/remove/${itemId}`);
    return response.data;
};

export const checkout = async () => {
    const response = await api.post('/orders/checkout');
    return response.data;
};
