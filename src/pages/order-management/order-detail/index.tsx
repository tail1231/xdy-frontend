import React, { useEffect } from "react";
import { PageContainer } from "@ant-design/pro-components";
import { Button, Card, Form, Input, message, Radio, Select, Space } from "antd";
import { getOrderDetail, updateOrder } from "@/services/order";
import { useCommonStore } from "@/store/commonStore";
import { useShallow } from "zustand/shallow";
import { useLocation } from "react-router-dom";

const OrderDetail: React.FC = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const location = useLocation();
  const { paymentMethods, isNewOptions, categories } = useCommonStore(
    useShallow((state) => ({
      isNewOptions: state.isNewOptions,
      categories: state.categories,
      paymentMethods: state.paymentMethods,
    }))
  );

  const init = async () => {
    const res = await getOrderDetail(location.state.order_id);
    console.log("订单详情", res);
    if (res.code === 200) {
      form.setFieldsValue({
        ...res.data,
      });
    }
  };

  const onFinish = async (values: any) => {
    try {
      messageApi.loading("提交中...", 0);
      console.log("values", values);
      const response = await updateOrder({
        ...values,
        order_id: location.state.order_id,
      });
      console.log("createOrder", response);
      if (response.code === 200) {
        messageApi.success(response.message);
        history.go(-1); // 跳转到订单管理页面
      } else {
        messageApi.error(response.message || "订单更新失败");
      }
    } catch (error) {
      messageApi.error("更新失败，请重试");
      console.error("更新订单失败:", error);
    } finally {
      messageApi.destroy();
    }
  };

  useEffect(() => {
    init();
  }, []);

  return (
    <PageContainer>
      {contextHolder}
      <Card variant="borderless">
        <Form
          form={form}
          onFinish={onFinish}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 14 }}
          layout="horizontal"
          style={{ maxWidth: "50vw", margin: "0 auto" }}
        >
          <Form.Item label="客户姓名" name="customerName">
            <Input disabled />
          </Form.Item>
          <Form.Item label="电话" name="phoneNumber">
            <Input maxLength={11} disabled />
          </Form.Item>
          <Form.Item label="地址" name="address">
            <Input disabled />
          </Form.Item>
          <Form.Item label="品类" name="category_id">
            <Select
              disabled
              showSearch
              placeholder="请选择品类"
              optionFilterProp="label"
              options={categories || []}
            />
          </Form.Item>
          <Form.Item label="型号" name="model">
            <Input disabled />
          </Form.Item>
          <Form.Item label="换新" name="isNew">
            <Radio.Group disabled options={isNewOptions || []} />
          </Form.Item>
          <Form.Item label="价格" name="price">
            <Input disabled />
          </Form.Item>
          <Form.Item label="数量" name="quantity">
            <Input disabled />
          </Form.Item>
          <Form.Item label="付款方式" name="paymentMethod">
            <Radio.Group disabled options={paymentMethods || []} />
          </Form.Item>
          <Form.Item label="购买时间" name="purchaseTime">
            <Input disabled />
          </Form.Item>
          <Form.Item label="备注" name="notes">
            <Input disabled />
          </Form.Item>
          <Form.Item
            wrapperCol={{
              offset: 4,
            }}
          >
            <Space size="large">
              <Button htmlType="button" onClick={() => history.go(-1)}>
                返回
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </PageContainer>
  );
};

export default OrderDetail;
