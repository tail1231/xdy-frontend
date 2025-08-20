import { create } from 'zustand';
import { persist } from 'zustand/middleware';

// 用户信息类型定义
interface UserInfo {
  id: number;
  username: string;
  nickname: string;
  avatar?: string;
  roles: string[];
  permissions: string[];
}

// 用户状态类型
interface UserState {
  userInfo: UserInfo | null;
  setUserInfo: (userInfo: UserInfo) => void;
  updateUserInfo: (partialUserInfo: Partial<UserInfo>) => void;
  clearUserInfo: () => void;
}

// 创建用户状态管理
export const useUserStore = create<UserState>()(
  persist(
    (set) => ({
      userInfo: null,
      setUserInfo: (userInfo) => set({ userInfo }),
      updateUserInfo: (partialUserInfo) => set((state) => ({
        userInfo: state.userInfo ? { ...state.userInfo, ...partialUserInfo } : null
      })),
      clearUserInfo: () => set({ userInfo: null })
    }),
    {
      name: 'user-storage', // 本地存储键名
      partialize: (state) => ({ userInfo: state.userInfo })
    }
  )
);