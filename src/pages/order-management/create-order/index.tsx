import React, { useEffect, useState } from "react";
import { PageContainer } from "@ant-design/pro-components";
import {
  Button,
  Card,
  Form,
  Input,
  message,
  Radio,
  Select,
  Space,
  Flex,
  DatePicker,
} from "antd";
import { createOrder } from "@/services/order";
import { useCommonStore } from "@/store/commonStore";
import { useShallow } from "zustand/shallow";
import to from "await-to-js";
import { fetchDistricts } from "@/services/common";
import { getcategoryBrands } from "@/services/brand";
import { DISTRICT_LEVEL, DistrictLevel } from "@/constants";
import { getAreaData } from "@/utils";
import dayjs from "dayjs";

const CreateOrder: React.FC = () => {
  const [form] = Form.useForm();
  const [messageApi, contextHolder] = message.useMessage();
  const { paymentMethods, isNewOptions, categories } = useCommonStore(
    useShallow((state) => ({
      isNewOptions: state.isNewOptions,
      categories: state.categories,
      paymentMethods: state.paymentMethods,
    }))
  );

  const [isChangedAddress, setIsChangedAddress] = useState(false);
  const [brands, setBrands] = useState<Array<API.OptionItem>>([]);
  const [province, setProvince] = useState<Array<API.ProvinceResponse>>([]);
  const [city, setCity] = useState<Array<API.CityResponse>>([]);
  const [district, setDistrict] = useState<Array<API.DistrictResponse>>([]);

  const onFinish = async (values: any) => {
    try {
      messageApi.loading("提交中...", 0);
      const params = {
        ...values,
        province: getAreaData(province, values.province),
        city: getAreaData(city, values.city),
        district: getAreaData(district, values.district),
      };
      const response = await createOrder(params);
      console.log("createOrder", response);
      if (response.code === 201) {
        messageApi.success(response.message);
        history.go(-1); // 跳转到订单管理页面
      } else {
        messageApi.error(response.message || "订单创建失败");
      }
    } catch (error) {
      messageApi.error("提交失败，请重试");
      console.error("创建订单失败:", error);
    } finally {
      messageApi.destroy();
    }
  };

  const onValuesChange = (changedValues: any) => {
    const [key, value] = Object.entries(changedValues)[0];
    console.log("key", key);
    console.log("value", value);
    if (key === "province") {
      setCity([]);
      setDistrict([]);
      form.resetFields(["city", "district"]);
      setIsChangedAddress(true);
    }
    if (key === "city") {
      setDistrict([]);
      form.resetFields(["district"]);
      setIsChangedAddress(true);
    }
    if (key === "category_id") {
      form.resetFields(["brand"]);
      getBrands(value as number);
    }
    if (DISTRICT_LEVEL[key as DistrictLevel] === "4") return;
    if (["province", "city"].includes(key))
      getDistrict(DISTRICT_LEVEL[key as DistrictLevel], (value as any).key);
  };

  const getBrands = async (id: number) => {
    const [, res] = await to(getcategoryBrands(id));
    console.log("品牌", res);
    if (res?.code === 200) setBrands(res.data);
  };

  const getDistrict = async (level: string, code?: string) => {
    const [, res] = await to(fetchDistricts({ id: code }));
    const _res: any = res;
    switch (level) {
      case "1":
        setProvince(_res?.result[0]);
        break;
      case "2":
        setCity(_res?.result[0]);
        break;
      case "3":
        setDistrict(_res?.result[0]);
        break;
    }
  };

  useEffect(() => {
    getDistrict("1");
    getDistrict("2", "320000");
    getDistrict("3", "320200");
  }, []);

  useEffect(() => {
    if (isChangedAddress) return;
    form.setFieldsValue({
      province: "320000",
      city: "320200",
      district: "320281",
    });
  }, [province, city, district]);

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
          initialValues={{
            isNew: 0,
            quantity: 1,
            paymentMethod: 2,
            purchaseTime: dayjs(),
          }}
          onValuesChange={onValuesChange}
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
            <Input placeholder="请输入客户姓名" />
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
            <Input maxLength={11} placeholder="请输入联系电话" />
          </Form.Item>
          <Form.Item label="地址" style={{ marginBottom: 0 }}>
            <Flex gap={16} align="baseline">
              <Form.Item
                name="province"
                // rules={[
                //   {
                //     required: true,
                //     message: "请选择省份",
                //   },
                // ]}
                style={{ flex: 1 }}
              >
                <Select
                  showSearch
                  placeholder="选择省份"
                  labelInValue
                  fieldNames={{
                    label: "fullname",
                    value: "id",
                  }}
                  filterOption={(input, option) =>
                    (option?.fullname ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={province}
                />
              </Form.Item>
              <Form.Item
                name="city"
                // rules={[
                //   {
                //     required: true,
                //     message: "请选择城市",
                //   },
                // ]}
                style={{ flex: 1 }}
              >
                <Select
                  showSearch
                  placeholder="选择城市"
                  labelInValue
                  fieldNames={{
                    label: "fullname",
                    value: "id",
                  }}
                  filterOption={(input, option) =>
                    (option?.fullname ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={city}
                />
              </Form.Item>
              <Form.Item
                name="district"
                // rules={[
                //   {
                //     required: true,
                //     message: "请选择区县",
                //   },
                // ]}
                style={{ flex: 1 }}
              >
                <Select
                  showSearch
                  placeholder="选择区县"
                  labelInValue
                  fieldNames={{
                    label: "fullname",
                    value: "id",
                  }}
                  filterOption={(input, option) =>
                    (option?.fullname ?? "")
                      .toLowerCase()
                      .includes(input.toLowerCase())
                  }
                  options={district}
                />
              </Form.Item>
            </Flex>
          </Form.Item>
          <Form.Item
            label="详细地址"
            name="address"
            rules={[
              {
                required: true,
                message: "请输入详细地址",
              },
            ]}
          >
            <Input placeholder="请输入详细地址" />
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
            <Input placeholder="请输入型号" />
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
            <Input placeholder="请输入商品价格" />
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
            <Input placeholder="请输入商品数量" />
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
                提交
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

export default CreateOrder;
