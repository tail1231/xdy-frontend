import React, { useEffect, useState } from "react";
import { PageContainer } from "@ant-design/pro-components";
import {
  Button,
  Card,
  DatePicker,
  Form,
  Input,
  message,
  Radio,
  Select,
  Space,
} from "antd";
import { getOrderDetail, updateOrder } from "@/services/order";
import { useCommonStore } from "@/store/commonStore";
import { useShallow } from "zustand/shallow";
import { useLocation } from "react-router-dom";
import to from "await-to-js";
import { getcategoryBrands } from "@/services/brand";
import dayjs from "dayjs";

const EditOrder: React.FC = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const location = useLocation();
  const [brands, setBrands] = useState<Array<API.OptionItem>>([]);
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
        purchaseTime: dayjs(res.data.purchaseTime),
      });
    }
    if (res.data.category_id) {
      getBrands(res.data.category_id);
    }
  };

  const getBrands = async (id: number) => {
    const [, res] = await to(getcategoryBrands(id));
    console.log("品牌", res);
    if (res?.code === 200) setBrands(res.data);
  };

  const onValuesChange = (changedValues: any) => {
    const [key, value] = Object.entries(changedValues)[0];
    if (key === "category_id") {
      form.resetFields(["brand"]);
      getBrands(value as number);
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
          onValuesChange={onValuesChange}
          labelCol={{ span: 4 }}
          wrapperCol={{ span: 14 }}
          layout="horizontal"
          style={{ maxWidth: "50vw", margin: "0 auto" }}
        >
          <Form.Item
            label="客户姓名"
            name="customerName"
            rules={[
              {
                required: true,
                message: "请输入客户姓名",
              },
              {
                pattern: /^[一-龥a-zA-Z0-9]+$/,
                message: "客户姓名不能包含特殊字符或空格",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="电话"
            name="phoneNumber"
            rules={[
              {
                required: true,
                message: "请输入电话",
              },
              {
                pattern: /^1[3-9]\d{9}$/,
                message: "请输入有效的11位手机号码",
              },
              {
                min: 11,
                max: 11,
                message: "电话号码长度必须为11位",
              },
            ]}
          >
            <Input maxLength={11} />
          </Form.Item>
          <Form.Item
            label="地址"
            name="address"
            rules={[
              {
                required: true,
                message: "请输入地址",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="品类"
            name="category_id"
            rules={[
              {
                required: true,
                message: "请选择品类",
              },
            ]}
          >
            <Select
              showSearch
              placeholder="请选择品类"
              optionFilterProp="label"
              options={categories || []}
            />
          </Form.Item>
          <Form.Item
            label="品牌"
            name="brand"
            rules={[
              {
                required: true,
                message: "请选择品牌",
              },
            ]}
          >
            <Select
              showSearch
              placeholder="请选择品牌"
              optionFilterProp="label"
              options={brands || []}
            />
          </Form.Item>
          <Form.Item
            label="型号"
            name="model"
            rules={[
              {
                required: true,
                message: "请输入型号",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="换新" name="isNew">
            <Radio.Group options={isNewOptions || []} />
          </Form.Item>
          <Form.Item
            label="价格"
            name="price"
            rules={[
              {
                required: true,
                message: "请输入价格",
              },
              {
                pattern: /^\d+(\.\d+)?$/,
                message: "价格只能包含数字和小数点",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="数量"
            name="quantity"
            rules={[
              {
                required: true,
                message: "请输入数量",
              },
            ]}
          >
            <Input />
          </Form.Item>
          <Form.Item label="付款方式" name="paymentMethod">
            <Radio.Group options={paymentMethods || []} />
          </Form.Item>
          <Form.Item label="购买时间" name="purchaseTime">
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
          <Form.Item label="备注" name="notes">
            <Input />
          </Form.Item>
          <Form.Item
            wrapperCol={{
              offset: 4,
            }}
          >
            <Space size="large">
              <Button type="primary" htmlType="submit">
                保存
              </Button>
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

export default EditOrder;
