import axios, { AxiosRequestConfig, CancelTokenSource } from 'axios';

// 请求缓存，用于取消重复请求
const requestCache = new Map<string, CancelTokenSource>();

/**
 * 生成请求标识key
 * @param config - Axios请求配置
 * @returns 请求唯一标识字符串
 */
export const generateRequestKey = (config: AxiosRequestConfig): string => {
  const { method, url, params, data } = config;
  return [method, url, JSON.stringify(params), JSON.stringify(data)].join('&');
};

/**
 * 取消重复请求
 * @param config - Axios请求配置
 */
export const cancelDuplicateRequest = (config: AxiosRequestConfig): void => {
  const requestKey = generateRequestKey(config);

  // 如果缓存中存在相同请求，则取消之前的请求
  if (requestCache.has(requestKey)) {
    const cancelTokenSource = requestCache.get(requestKey);
    cancelTokenSource?.cancel('取消重复请求');
    requestCache.delete(requestKey);
  }

  // 创建新的取消令牌并添加到缓存
  const newCancelTokenSource = axios.CancelToken.source();
  config.cancelToken = newCancelTokenSource.token;
  requestCache.set(requestKey, newCancelTokenSource);
};

/**
 * 从缓存中移除请求
 * @param config - Axios请求配置
 */
export const removeRequestFromCache = (config: AxiosRequestConfig): void => {
  const requestKey = generateRequestKey(config);
  requestCache.delete(requestKey);
};