import axios from "axios";

export const api = axios.create({
  baseURL: import.meta.env.DEV ? "" : import.meta.env.VITE_APP_API_URL,
  headers: { "Content-Type": "application/json" },
});

/* GET /api/track/:orderId */
export const trackOrderApi = async (orderId: string) => {
  const { data } = await api.get(`/api/track/${orderId}/track-order`);
  return data;
};

/* GET /api/products */
export const listProductsApi = async () => {
  const { data } = await api.get(`/api/products/list-products`);
  return data;
};

/* GET /api/payments/verify/:reference */
export const verifyPaymentApi = async (reference: string) => {
  const { data } = await api.get(`/api/payments/verify/${reference}`);
  return data;
};

/** GET /api/products/:id */
export const getProductApi = async (productId: string) => {
  const { data } = await api.get(`/api/products/${productId}/get-product`);
  return data;
};

/** GET /api/regions */
export const listRegionsApi = async () => {
  const { data } = await api.get(`/api/regions/list-region`);
  return data;
};

/** POST /api/orders */
export const createOrderApi = async (payload: {
  customer: {
    name: string;
    email: string;
    phone: string;
    address: string;
    country: string;
    state?: string;
  };
  items: Array<{
    productId: string | null;
    color: string;
    size: string;
    quantity: number;
    placement: string;
    frontInscription?: string;
    backInscription?: string;
  }>;
}) => {
  const { data } = await api.post(`/api/orders/create-orders`, payload);
  return data;
};

export default api;