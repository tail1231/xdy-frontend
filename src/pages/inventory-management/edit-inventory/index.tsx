import React, { useEffect } from "react";
import { PageContainer } from "@ant-design/pro-components";
import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  message,
  Select,
  Space,
} from "antd";
import { useNavigate } from "react-router-dom";

const EditInventory: React.FC = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();

  // 模拟类别选项
  const categoryOptions = [
    { label: "类别1", value: "1" },
    { label: "类别2", value: "2" },
    { label: "类别3", value: "3" },
  ];

  // 初始化表单数据
  useEffect(() => {
    // 在实际项目中，这里会通过API获取数据并设置表单值
    form.setFieldsValue({
      name: "",
      category: "",
      quantity: 0,
      price: 0,
      description: "",
    });
  }, [form]);

  // 提交表单处理
  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      console.log("values", values);
      messageApi.success("保存成功");
      navigate("/inventory-management/inventory-list");
    } catch (error) {
      console.error(error);
      messageApi.error("保存失败，请检查表单");
    }
  };

  return (
    <PageContainer>
      {contextHolder}
      <Card variant="borderless">
        <Form
          form={form}
          layout="horizontal"
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 14 }}
          style={{ maxWidth: "50vw", margin: "0 auto" }}
        >
          <Form.Item
            name="name"
            label="商品名称"
            rules={[{ required: true, message: "请输入商品名称" }]}
          >
            <Input placeholder="请输入商品名称" />
          </Form.Item>

          <Form.Item
            name="category"
            label="商品类别"
            rules={[{ required: true, message: "请选择商品类别" }]}
          >
            <Select placeholder="请选择商品类别" options={categoryOptions} />
          </Form.Item>

          <Form.Item
            name="quantity"
            label="库存数量"
            rules={[{ required: true, message: "请输入库存数量" }]}
          >
            <InputNumber
              min={0}
              style={{ width: "100%" }}
              placeholder="请输入库存数量"
            />
          </Form.Item>
          <Form.Item name="description" label="商品描述">
            <Input.TextArea rows={4} placeholder="请输入商品描述" />
          </Form.Item>

          <Form.Item wrapperCol={{ offset: 4 }}>
            <Space size="large">
              <Button type="primary" onClick={handleSubmit}>
                保存
              </Button>
              <Button
                onClick={() => navigate("/inventory-management/inventory-list")}
              >
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </PageContainer>
  );
};

export default EditInventory;
