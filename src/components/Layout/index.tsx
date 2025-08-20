import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { Button, Layout as AntLayout, Dropdown, Avatar, MenuProps } from "antd"; // 新增导入
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import Menu from "@/components/Menu";
import { useCommonStore } from "@/store/commonStore";
import { useUserStore } from "@/store/userStore";
import { useShallow } from "zustand/shallow";
import styles from "./index.module.less";

const { Header, Sider, Content } = AntLayout;

const Layout = () => {
  const navigate = useNavigate();
  const { userInfo } = useUserStore(
    useShallow((state) => ({
      userInfo: state.userInfo,
    }))
  );
  const [collapsed, setCollapsed] = useState(false);

  // 定义Dropdown菜单
  const items: MenuProps["items"] = [
    {
      key: "profile",
      label: "个人资料",
      onClick: () => console.log("个人资料点击"),
    },
    {
      key: "password",
      label: "修改密码",
      onClick: () => navigate("/change-password"),
    },
    {
      key: "logout",
      label: "退出登录",
      onClick: () => useCommonStore.getState().loginOut(),
    },
  ];

  return (
    <AntLayout className={styles.layout}>
      <Sider
        width={240}
        className={styles.sider}
        trigger={null}
        collapsible
        collapsed={collapsed}
      >
        <div className={styles.logo} />
        <Menu />
      </Sider>
      <AntLayout className={styles.mainLayout}>
        <Header
          className={styles.header}
          style={{
            padding: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Button
            type="text"
            icon={
              collapsed ? (
                <MenuUnfoldOutlined style={{ fontSize: 22 }} />
              ) : (
                <MenuFoldOutlined style={{ fontSize: 22 }} />
              )
            }
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />

          {/* 新增个人信息区域 */}
          <div
            style={{
              marginRight: 60,
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
            }}
          >
            <Dropdown menu={{ items }} placement="bottomRight">
              <div style={{ display: "flex", alignItems: "center" }}>
                <Avatar icon={<UserOutlined />} style={{ marginRight: 16 }} />
                <span>{userInfo?.username}</span>
              </div>
            </Dropdown>
          </div>
        </Header>
        <Content className={styles.content}>
          <Outlet />
        </Content>
      </AntLayout>
    </AntLayout>
  );
};

export default Layout;
