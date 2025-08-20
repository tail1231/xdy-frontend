import { useEffect } from "react";
import { ConfigProvider, notification } from "antd";
import ActionsModal from "@/components/ActionsModal";
import { useCommonStore } from "./store/commonStore";
import { RouterProvider } from "react-router-dom";
import { useShallow } from "zustand/shallow";
import router from "./routes";

const App = () => {
  const [api, contextHolder] = notification.useNotification();
  const {
    notificationConfig,
    hideNotification,
    loginOut,
    setLoginExpiredVisible,
  } = useCommonStore();

  const { loginExpriedVisible } = useCommonStore(
    useShallow((state) => ({
      loginExpriedVisible: state.loginExpriedVisible,
    }))
  );

  const {
    visible,
    message,
    description,
    duration = 5,
    type = "info",
  } = notificationConfig;

  useEffect(() => {
    if (visible) {
      api.open({
        type,
        message,
        description,
        duration,
        onClose: hideNotification,
      });
    } else {
      api.destroy();
    }
  }, [visible, message, description, duration, type, api, hideNotification]);

  return (
    <>
      {contextHolder}
      <ConfigProvider
        theme={{
          token: {
            fontSize: 22,
            marginXS: 8,
            marginSM: 48,
            marginMD: 48,
            marginLG: 48,
            paddingXS: 8,
            paddingSM: 16,
            paddingMD: 24,
            controlHeight: 48,
          },
        }}
      >
        <RouterProvider router={router} />
        <ActionsModal
          title="登录过期"
          open={loginExpriedVisible}
          actions={[
            {
              key: "re-login",
              text: "重新登录",
              type: "primary",
              click: () => {
                loginOut();
                setLoginExpiredVisible(false);
              },
            },
          ]}
        >
          当前账号登录已经过期，请重新登录!
        </ActionsModal>
      </ConfigProvider>
    </>
  );
};

export default App;
