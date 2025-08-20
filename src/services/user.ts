import request from "@/utils/request";

export const registerAuth = (params: { [key: string]: any }) => {
  return request.post("/api/auth/register", params);
};

export const loginAuth = (params: { [key: string]: any }) => {
  return request.post<API.UserLoginResponse>("/api/auth/login", params);
};

export const changePassword = (params: { [key: string]: any }) => {
  return request.post("/api/auth/change-password", params);
};
