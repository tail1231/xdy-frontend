import axios, {
  AxiosRequestConfig,
} from "axios";
import { useAuthStore } from "@/store/authStore";
import { handleHttpError } from './errorHandler';
import { cancelDuplicateRequest, removeRequestFromCache } from './requestCache';

class HttpClient {
  private instance;

  constructor() {
    // 创建axios实例
    this.instance = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || "",
      timeout: 15000, // 将默认超时时间改为15000ms
      headers: {
        "Content-Type": "application/json;charset=utf-8",
      },
    });

    // 初始化拦截器
    this.initializeInterceptors();
  }

  // 初始化拦截器
  private initializeInterceptors() {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config) => {
        // 取消之前的相同请求
        cancelDuplicateRequest(config);

        // 可以在这里添加token等请求头
        const token = useAuthStore.getState().token;
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
      },
      (error) => {
        console.error("请求拦截器错误:", error);
        return Promise.reject(error);
      }
    );

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response) => {
        // 从缓存中移除已完成的请求
        removeRequestFromCache(response.config);
        return response.data;
      },
      (error) => {
        // 从缓存中移除已完成的请求
        if (error.config) {
          removeRequestFromCache(error.config);
        }

        // 错误处理
        handleHttpError(error);
        return Promise.reject(error);
      }
    );
  }

  // GET请求
  get<T = any>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<API.ResType<T>> {
    return this.instance.get(url, { params, ...config });
  }

  // POST请求
  post<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<API.ResType<T>> {
    return this.instance.post(url, data, config);
  }

  // PUT请求
  put<T = any>(
    url: string,
    data?: any,
    config?: AxiosRequestConfig
  ): Promise<API.ResType<T>> {
    return this.instance.put(url, data, config);
  }

  // DELETE请求
  delete<T = any>(
    url: string,
    params?: any,
    config?: AxiosRequestConfig
  ): Promise<API.ResType<T>> {
    return this.instance.delete(url, { params, ...config });
  }
}

// 导出实例
export const httpClient = new HttpClient();
export default httpClient;
