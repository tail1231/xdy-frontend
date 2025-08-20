import request from "@/utils/request";

export const getCustomers = (params: { [key: string]: any }) => {
  return request.get<API.CustomerResponse>("/api/customers", params);
};

export const exportCustomers = (params?: { [key: string]: any }) => {
  return request.get("/api/customers/export", params, {
    responseType: "blob",
  });
};
