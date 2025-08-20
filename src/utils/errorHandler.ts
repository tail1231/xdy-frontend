import axios, { AxiosError } from "axios";
import { useCommonStore } from "@/store/commonStore";

/**
 * 处理HTTP请求错误
 * @param error - Axios错误对象
 */
export const handleHttpError = (error: AxiosError<any>): void => {
  if (axios.isCancel(error)) {
    console.error("请求已取消:", error.message);
    return;
  }

  // 明确断言error为AxiosError类型
  const axiosError = error as AxiosError<any>;
  if (axiosError.response) {
    // HTTP错误状态码处理
    const { status, statusText } = axiosError.response;
    console.log("axiosError", axiosError);
    console.log("status", status);
    console.log("statusText", statusText);
    let errorMessage =
      axiosError.response.data.message || "请求失败，请稍后重试";
    let notificationConfig: {
      message: string;
      description: string;
      duration?: number | null;
      type?: "success" | "info" | "warning" | "error";
      actions?: boolean;
    } = {
      message: `错误：${status}`,
      description: errorMessage,
      duration: 3,
      type: "error",
    };
    switch (status) {
      case 400:
        console.error("请求参数错误:", statusText);
        break;
      case 401:
        errorMessage = "登录过期，请重新登录";
        // 可以在这里添加跳转到登录页的逻辑
        if (axiosError.response.data.code === "USER_003") {
          useCommonStore.getState().setLoginExpiredVisible(true);
        }
        break;
      case 403:
        errorMessage = "您没有权限执行此操作";
        break;
      case 404:
        errorMessage = "请求资源不存在";
        break;
      case 500:
        errorMessage = "服务器内部错误";
        break;
      default:
        errorMessage = `请求错误: ${status} ${statusText}`;
    }
    useCommonStore.getState().showNotification(notificationConfig);
  } else if (axiosError.request) {
    // 网络错误
    console.error("网络错误，请检查网络连接");
  } else {
    // 其他错误
    console.error("请求失败:", axiosError.message);
  }
};
