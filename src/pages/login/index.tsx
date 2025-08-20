import { useState } from "react";
import { Button, Checkbox, Flex, Form, FormProps, Input } from "antd";
import { loginAuth } from "@/services/user";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import { useUserStore } from "@/store/userStore";
import Images from "@/utils/Images";
import styles from "./index.module.less";

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const Login = () => {
  const navigate = useNavigate();
  const { setTokens } = useAuthStore();
  const { setUserInfo } = useUserStore();
  const [loading, setLoading] = useState(false);

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    setLoading(true);
    try {
      const res = await loginAuth(values);
      console.log("登录", res);
      if (res.code === 200) {
        setTokens(res.data.token);
        setUserInfo({
          id: res.data.userId,
          username: res.data.username,
          nickname: "",
          roles: [],
          permissions: [],
        });
        navigate("/");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.login}>
      <div className={styles.login_inner}>
        <div className={styles.login_top}>
          <span className={styles.login_logo}>
            <img src={Images.Logo} />
          </span>
          <span className={styles.login_title}>-</span>
        </div>
        <div className={styles.login_form}>
          <Form
            name="login"
            initialValues={{ remember: true }}
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 18 }}
            onFinish={onFinish}
          >
            <Form.Item
              label="用户名"
              name="username"
              rules={[{ required: true, message: "请输入你的用户名!" }]}
            >
              <Input size="large" placeholder="请输入用户名" allowClear />
            </Form.Item>
            <Form.Item
              label="密码"
              name="password"
              rules={[{ required: true, message: "请输入你的密码!" }]}
            >
              <Input.Password placeholder="请输入密码" />
            </Form.Item>
            <Form.Item label={null}>
              <Flex justify="space-between" align="center">
                <Form.Item name="remember" valuePropName="checked" noStyle>
                  <Checkbox>自动登录</Checkbox>
                </Form.Item>
                <a href="">忘记密码</a>
              </Flex>
            </Form.Item>

            <Form.Item label={null}>
              <Button block type="primary" htmlType="submit" loading={loading}>
                登录
              </Button>
              or
              <a href="javascript:;" onClick={() => navigate("/register")}>
                立即注册!
              </a>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Login;
