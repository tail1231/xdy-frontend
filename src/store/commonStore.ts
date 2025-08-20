import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { useAuthStore } from "./authStore";
import { useMenuStore } from "./menuStore";
import { useUserStore } from "./userStore";

interface NotificationConfig {
  visible: boolean;
  message: string;
  description: string;
  duration?: number | null;
  type?: "success" | "info" | "warning" | "error";
  actions?: boolean;
}

interface CommonState extends API.PublicDataResponse {
  loginOut: () => void;
  city: API.CityResponse[];
  clearPublicData: () => void;
  hideNotification: () => void;
  loginExpriedVisible: boolean;
  province: API.ProvinceResponse[];
  district: API.DistrictResponse[];
  notificationConfig: NotificationConfig;
  setPublicData: (data: API.PublicDataResponse) => void;
  showNotification: (config: Omit<NotificationConfig, "visible">) => void;
  setProvinceData: (data: API.ProvinceResponse[]) => void;
  setCityData: (data: API.CityResponse[]) => void;
  setDistrictData: (data: API.DistrictResponse[]) => void;
  setLoginExpiredVisible: (visible: boolean) => void;
}

const INIT_PUBLIC_DATA: API.PublicDataResponse = {
  isNewOptions: [],
  paymentMethods: [],
  categories: [],
};

const INIT_NOTIFICATION_CONFIG: NotificationConfig = {
  visible: false,
  message: "",
  description: "",
  duration: 5,
  type: "info",
};

export const useCommonStore = create<CommonState>()(
  persist(
    (set) => ({
      ...INIT_PUBLIC_DATA,
      notificationConfig: INIT_NOTIFICATION_CONFIG,
      loginExpriedVisible: false,
      province: [],
      city: [],
      district: [],
      setPublicData: (publicData) => set({ ...publicData }),
      clearPublicData: () => set({ ...INIT_PUBLIC_DATA }),
      setProvinceData: (provinceData) => set({ province: provinceData }),
      setCityData: (cityData) => set({ city: cityData }),
      setDistrictData: (districtData) => set({ district: districtData }),
      setLoginExpiredVisible: (visible) =>
        set({ loginExpriedVisible: visible }),
      loginOut: () => {
        useAuthStore.getState().clearTokens();
        useMenuStore.getState().clearMenus();
        useUserStore.getState().clearUserInfo();
        set(INIT_PUBLIC_DATA);
      },
      showNotification: (config) =>
        set({
          notificationConfig: {
            ...config,
            visible: true,
          },
        }),
      hideNotification: () =>
        set({
          notificationConfig: INIT_NOTIFICATION_CONFIG,
        }),
    }),
    {
      name: "common_storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        city: state.city,
        district: state.district,
        province: state.province,
        isNewOptions: state.isNewOptions,
        paymentMethods: state.paymentMethods,
        categories: state.categories,
      }),
    }
  )
);
