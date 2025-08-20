import { fetchMenu, fetchPublicData } from "@/services/common";
import React, { useEffect } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useMenuStore } from "@/store/menuStore";
import { useCommonStore } from "@/store/commonStore";
import { useShallow } from "zustand/shallow";
import { message } from "antd";

const ProtectedLayout: React.FC = () => {
  const setMenus = useMenuStore((state) => state.setMenus);
  const setPermissions = useMenuStore((state) => state.setPermissions);
  const { setPublicData } = useCommonStore();

  const { token, setupStorageListener } = useAuthStore(
    useShallow((state) => ({
      token: state.token,
      setupStorageListener: state.setupStorageListener,
    }))
  );

  // 初始化localStorage监听器
  useEffect(() => {
    return setupStorageListener();
  }, [setupStorageListener]);

  useEffect(() => {
    if (!token) return;
    const initSystem = async () => {
      // 使用Promise.allSettled代替Promise.all，确保一个接口失败不影响其他接口
      const results = await Promise.allSettled([
        fetchMenu(),
        fetchPublicData(),
      ]);
      // 处理菜单数据
      if (results[0].status === "fulfilled") {
        const menuResponse = results[0].value;
        if (menuResponse.code === 200) {
          setMenus(menuResponse.data.menus);
          setPermissions(menuResponse.data.permissions);
        } else {
          message.error(
            `菜单数据加载失败: ${menuResponse.message || "未知错误"}`
          );
        }
      } else {
      }
      // 处理公共数据
      if (results[1].status === "fulfilled") {
        const publicDataResponse = results[1].value;
        if (publicDataResponse.code === 200) {
          setPublicData(publicDataResponse.data);
        } else {
          message.error(
            `公共数据加载失败: ${publicDataResponse.message || "未知错误"}`
          );
        }
      } else {
        message.error(
          `公共数据接口请求失败: ${results[1].reason?.message || "网络错误"}`
        );
      }
    };
    initSystem();
  }, [setMenus, setPublicData, token]);

  return token ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedLayout;
