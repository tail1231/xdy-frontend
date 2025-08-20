import request from "../utils/request";

// 示例: 用户登录
interface LoginParams {
  username: string;
  password: string;
}

interface LoginResponse {
  code: number;
  data: {
    token: string;
    userInfo: {
      id: number;
      name: string;
    };
  };
  message: string;
}

export const login = (params: LoginParams) => {
  return request.post<LoginResponse>("/api/login", params);
};

// 示例: 获取订单列表
interface OrderListParams {
  page: number;
  pageSize: number;
  status?: number;
}

interface OrderItem {
  id: number;
  orderNo: string;
  amount: number;
  status: number;
  createTime: string;
}

interface OrderListResponse {
  code: number;
  data: {
    list: OrderItem[];
    total: number;
  };
  message: string;
}

export const getOrderList = (params: OrderListParams) => {
  return request.get<OrderListResponse>("/api/orders", {
    params,
    timeout: 15000,
  });
};

// 示例: 更新订单状态
interface UpdateOrderStatusParams {
  id: number;
  status: number;
}

export const updateOrderStatus = (data: UpdateOrderStatusParams) => {
  return request.put<{ code: number; message: string }>(
    `/api/orders/${data.id}/status`,
    data
  );
};

// 示例: 删除订单
interface DeleteOrderParams {
  id: number;
}

export const deleteOrder = (params: DeleteOrderParams) => {
  return request.delete<{ code: number; message: string }>("/api/orders", {
    params,
  });
};
