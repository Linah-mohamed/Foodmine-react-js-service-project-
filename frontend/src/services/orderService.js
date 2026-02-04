import axios from 'axios';

export const createOrder = async order => {
  try {
    const { data } = await axios.post('/api/orders/create', order);
    return data;
  } catch (error) {
    throw error;
  }
};

export const getNewOrderForCurrentUser = async () => {
  const { data } = await axios.get('/api/orders/newOrderForCurrentUser');
  return data;
};

export const pay = async paymentId => {
  try {
    const { data } = await axios.put('/api/orders/pay', { paymentId });
    return data;
  } catch (error) {
    throw error;
  }
};

export const trackOrderById = async orderId => {
  try {
    const { data } = await axios.get('/api/orders/track/' + orderId);
    return data;
  } catch (error) {
    console.error('[OrderService] Error tracking order:', error);
    console.error('[OrderService] Request URL:', error.config?.url);
    console.error('[OrderService] Response:', error.response?.data);
    throw error;
  }
};

export const getAll = async state => {
  try {
    // If state is undefined, null, or empty, call /api/orders without trailing slash
    // Otherwise, call /api/orders/{state}
    const url = state ? `/api/orders/${state}` : '/api/orders';
    const { data } = await axios.get(url);
    return data;
  } catch (error) {
    console.error('[OrderService] Error fetching orders:', error);
    console.error('[OrderService] Request URL:', error.config?.url);
    console.error('[OrderService] Response:', error.response?.data);
    throw error;
  }
};

export const getAllStatus = async () => {
  const { data } = await axios.get(`/api/orders/allstatus`);
  return data;
};
