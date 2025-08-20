import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface MenuState {
  menus: API.MenuItem[];
  permissions: Array<string>;
  openKeys: string[];
  setMenus: (menus: API.MenuItem[]) => void;
  setPermissions: (permissions: Array<string>) => void;
  setOpenKeys: (openKeys: string[]) => void;
  addMenu: (menu: API.MenuItem) => void;
  clearMenus: () => void;
}

export const useMenuStore = create<MenuState>()(
  persist(
    (set) => ({
      menus: [],
      permissions: [],
      openKeys: [],
      setMenus: (menus) => set({ menus }),
      setPermissions: (permissions) => set({ permissions }),
      setOpenKeys: (openKeys) => set({ openKeys }),
      addMenu: (menu) => set((state) => ({ menus: [...state.menus, menu] })),
      clearMenus: () => set({ menus: [], permissions: [], openKeys: [] }),
    }),
    {
      name: "menu_storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);
