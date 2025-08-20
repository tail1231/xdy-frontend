import { useState } from "react";
import { Button, Form, FormProps, Input, notification } from "antd";
import { registerAuth } from "@/services/user";
import { useNavigate } from "react-router-dom";
import { useCommonStore } from "@/store/commonStore";
import Images from "@/utils/Images";
import styles from "./index.module.less";

type FieldType = {
  username?: string;
  password?: string;
  remember?: string;
};

const Register = () => {
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();
  const [loading, setLoading] = useState(false);

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    setLoading(true);
    try {
      const res = await registerAuth(values);
      console.log("注册", res);
      if (res.code === 201) {
        api.success({
          message: "注册成功",
        });
        navigate("/");
      }
    } catch (err) {
      const error = err as API.ServiceErrorResponse;
      const { code, message } = error;
      useCommonStore.getState().showNotification({
        message: `错误码：${code}`,
        description: message,
        duration: 3,
        type: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.login}>
      {contextHolder}
      <div className={styles.login_inner}>
        <div className={styles.login_top}>
          <span className={styles.login_logo}>
            <img src={Images.Logo} />
          </span>
          <span className={styles.login_title}>账号注册</span>
        </div>
        <div className={styles.login_form}>
          <Form
            name="login"
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 18 }}
            onFinish={onFinish}
          >
            <Form.Item
              label="用户名"
              name="username"
              rules={[{ required: true, message: "请输入用户名" }]}
            >
              <Input size="large" placeholder="请输入用户名" />
            </Form.Item>
            <Form.Item
              label="密码"
              name="password"
              rules={[{ required: true, message: "请输入密码!" }]}
            >
              <Input.Password placeholder="请输入密码" />
            </Form.Item>
            <Form.Item label={null}>
              <div className={styles.register_action}>
                <Button
                  block
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                >
                  注册
                </Button>
                <Button block type="default" onClick={() => navigate(-1)}>
                  取消
                </Button>
              </div>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>
  );
};

export default Register;
