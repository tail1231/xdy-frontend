import React, { ComponentType, useMemo } from "react";
import { Menu as AntMenu } from "antd";
import * as Icons from "@ant-design/icons";
import { useLocation, useNavigate } from "react-router-dom";
import { useMenuStore } from "@/store/menuStore";
import { useShallow } from "zustand/shallow";

interface FormattedMenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  children?: FormattedMenuItem[];
}

type AntIconName = keyof typeof Icons;

const Menu = () => {
  const { menus, openKeys, setOpenKeys } = useMenuStore(
    useShallow((state) => ({
      menus: state.menus,
      openKeys: state.openKeys,
      setOpenKeys: state.setOpenKeys,
    }))
  );
  const navigate = useNavigate();
  const location = useLocation();

  const handleOpenChange = (keys: string[]) => {
    setOpenKeys(keys);
  };

  const getSafeIcon = (name: string): ComponentType | null => {
    const iconName = name as AntIconName;
    if (!(iconName in Icons)) return null;

    const Icon = Icons[iconName] as any;
    if (typeof Icon === "function" || (Icon && Icon.$$typeof)) {
      return Icon as ComponentType;
    }

    return null;
  };

  const transformAndFilterMenu = (
    items: API.MenuItem[]
  ): FormattedMenuItem[] => {
    return items
      .filter((item) => !item.hidden) // 先过滤掉隐藏项
      .map((item) => {
        // 递归处理子菜单
        const children = item.children
          ? transformAndFilterMenu(item.children)
          : undefined;

        // 处理图标转换
        const icon = item.icon
          ? (() => {
              const IconComponent = getSafeIcon(item.icon);
              return IconComponent ? React.createElement(IconComponent) : null;
            })()
          : undefined;

        return {
          key: item.key,
          label: item.label,
          icon,
          children,
        };
      });
  };

  // 使用一个函数完成过滤和转换
  const formattedMenus = useMemo(() => {
    return transformAndFilterMenu(menus as API.MenuItem[]);
  }, [menus]);

  return (
    <AntMenu
      theme="dark"
      mode="inline"
      selectedKeys={[location.pathname]}
      openKeys={openKeys}
      onOpenChange={handleOpenChange}
      items={formattedMenus}
      onClick={(e) => navigate(e.key)}
    />
  );
};

export default Menu;
