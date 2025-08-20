import { useState } from "react";
import { Button, Form, FormProps, Input } from "antd";
import { changePassword } from "@/services/user";
import { useNavigate } from "react-router-dom";
import { useCommonStore } from "@/store/commonStore";
import Images from "@/utils/Images";
import styles from "./index.module.less";

type FieldType = {
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
};

const ChangePassword = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onFinish: FormProps<FieldType>["onFinish"] = async (values) => {
    setLoading(true);
    const res = await changePassword(values);
    setLoading(false);
    console.log("修改密码", res);
    if (res.code === 200) {
      useCommonStore.getState().loginOut();
      navigate("/login");
    }
  };

  const onFinishFailed: FormProps<FieldType>["onFinishFailed"] = (
    errorInfo
  ) => {
    console.log("Failed:", errorInfo);
  };

  return (
    <div className={styles.change_password}>
      <div className={styles.change_password_inner}>
        <div className={styles.change_password_top}>
          <span className={styles.change_password_logo}>
            <img src={Images.Logo} />
          </span>
          <span className={styles.change_password_title}>修改密码</span>
        </div>
        <div className={styles.change_password_form}>
          <Form
            name="change_password"
            onFinish={onFinish}
            onFinishFailed={onFinishFailed}
            labelCol={{ span: 6 }}
            wrapperCol={{ span: 18 }}
          >
            <Form.Item
              label="当前密码"
              name="currentPassword"
              rules={[{ required: true, message: "请输入当前密码" }]}
            >
              <Input.Password placeholder="请输入旧密码" />
            </Form.Item>
            <Form.Item
              label="新密码"
              name="newPassword"
              rules={[{ required: true, message: "请输入新密码" }]}
            >
              <Input.Password placeholder="请输入新的密码" />
            </Form.Item>
            <Form.Item
              label="确认密码"
              name="confirmPassword"
              rules={[{ required: true, message: "请再次输入新密码" }]}
            >
              <Input.Password placeholder="请再次输入新密码" />
            </Form.Item>
            <Form.Item label={null}>
              <div className={styles.change_password_action}>
                <Button
                  block
                  type="primary"
                  htmlType="submit"
                  loading={loading}
                >
                  提交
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

export default ChangePassword;
