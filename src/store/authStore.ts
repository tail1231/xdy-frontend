import { create } from "zustand";
import { persist } from "zustand/middleware";

// 认证状态类型
interface AuthState {
  token: string | null;
  setTokens: (token: string, refreshToken?: string) => void;
  clearTokens: () => void;
  setupStorageListener: () => () => void;
}

// 初始认证状态
const INIT_AUTH_STATE: Omit<
  AuthState,
  "setTokens" | "clearTokens" | "setupStorageListener"
> = {
  token: null,
};

// 创建认证状态管理并启用持久化
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      ...INIT_AUTH_STATE,
      setTokens: (token,) =>
        set({
          token,
        }),
      clearTokens: () => set((state) => ({
        ...state,
        token: null,
      })),
      // 添加监听localStorage变化的方法
      setupStorageListener: () => {
        const handleStorageChange = () => {
          try {
            const authStorage = localStorage.getItem("auth-storage");
            console.log('-----', authStorage)
            if (!authStorage) {
              set(INIT_AUTH_STATE);
              return;
            }
            const parsedAuth = JSON.parse(authStorage);
            if (!parsedAuth?.state.token) {
              set(INIT_AUTH_STATE);
            } else {
              set(() => ({
                token: parsedAuth.state.token,
              }))
            }
          } catch (error) {
            console.error("Failed to parse auth storage:", error);
            set(INIT_AUTH_STATE);
          }
        };

        window.addEventListener("storage", handleStorageChange);
        return () => {
          window.removeEventListener("storage", handleStorageChange);
        };
      },
    }),
    {
      name: "auth-storage", // 本地存储键名
      partialize: (state) => ({
        token: state.token,
      }),
    }
  )
);
