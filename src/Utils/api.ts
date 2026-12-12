import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.DEV ? "" : import.meta.env.VITE_APP_API_URL,
  headers: { "Content-Type": "application/json" },
});

/** GET /api/track/:orderId */
export const trackOrderApi = async (orderId: string) => {
  const { data } = await api.get(`/api/track/${orderId}/track-order`);
  return data;
};

/** GET /api/products */
export const listProductsApi = async () => {
  const { data } = await api.get(`/api/products/list-products`);
  return data;
};

/** GET /api/payments/verify/:reference */
export const verifyPaymentApi = async (reference: string) => {
  const { data } = await api.get(`/api/payments/verify/${reference}`);
  return data;
};


export default api;