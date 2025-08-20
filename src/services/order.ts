import request from "@/utils/request";

export const getOrder = (params: { [key: string]: any }) => {
  return request.get<API.OrderResponse>("/api/orders", params);
};

export const createOrder = (params: { [key: string]: any }) => {
  return request.post("/api/orders", params);
};

export const getOrderDetail = (id: number) => {
  return request.get<API.OrderItem>(`/api/orders/${id}`);
};

export const updateOrder = (params: { [key: string]: any }) => {
  return request.put(`/api/orders/${params.order_id}`, params);
};

export const deleteOrder = (id: number) => {
  return request.delete(`/api/orders/${id}`);
};

export const exportOrders = (params?: { [key: string]: any }) => {
  return request.get("/api/orders/export", params, {
    responseType: 'blob',
  });
};
