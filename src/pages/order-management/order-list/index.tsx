import React, { useEffect, useState } from "react";
import { PageContainer } from "@ant-design/pro-components";
import type { TableProps } from "antd";
import {
  Button,
  Card,
  Col,
  DatePicker,
  Form,
  Input,
  Popconfirm,
  Row,
  Select,
  Space,
  Table,
  notification,
} from "antd";
import { CheckOutlined, CloseOutlined } from "@ant-design/icons";
import { deleteOrder, exportOrders, getOrder } from "@/services/order";
import { useNavigate } from "react-router-dom";
import { useCommonStore } from "@/store/commonStore";
import { useShallow } from "zustand/shallow";
import { getLabelByValue } from "@/utils";
import { downloadBlobFile } from "@/utils";
import dayjs from "dayjs";

const { RangePicker } = DatePicker;

const OrderManagement: React.FC = () => {
  const [form] = Form.useForm();
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();

  const { categories } = useCommonStore(
    useShallow((state) => ({
      categories: state.categories,
    }))
  );

  const [tableList, setTableList] = useState<API.OrderItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  });
  const [searchParams, setSearchParams] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const columns: TableProps<API.OrderItem>["columns"] = [
    {
      title: "购买日期",
      dataIndex: "purchaseTime",
      key: "purchaseTime",
      render: (text) => dayjs(text).format("YYYY-MM-DD"),
    },
    {
      title: "客户姓名",
      dataIndex: "customerName",
      key: "customerName",
    },
    {
      title: "电话",
      dataIndex: "phoneNumber",
      key: "phoneNumber",
    },
    {
      title: "地址",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "品类",
      dataIndex: "categoryName",
      key: "categoryName",
    },
    {
      title: "品牌",
      dataIndex: "brand",
      key: "brand",
    },
    {
      title: "型号",
      dataIndex: "model",
      key: "model",
    },
    {
      title: "换新",
      dataIndex: "isNew",
      key: "isNew",
      render: (text) => (text === 1 ? <CheckOutlined /> : <CloseOutlined />),
    },
    {
      title: "价格",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "数量",
      dataIndex: "quantity",
      key: "quantity",
    },
    {
      title: "付款方式",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
    },
    {
      title: "备注",
      dataIndex: "notes",
      key: "notes",
    },
    {
      title: "操作",
      key: "operation",
      fixed: "right",
      width: 220,
      render: (_, record) => (
        <Space size="large">
          <a
            onClick={() =>
              navigate("/order-management/order-detail", {
                state: {
                  order_id: record.orderId,
                },
              })
            }
          >
            详情
          </a>
          <a
            onClick={() =>
              navigate("/order-management/edit-order", {
                state: {
                  order_id: record.orderId,
                },
              })
            }
          >
            编辑
          </a>

          <Popconfirm
            title="删除此订单"
            description="您确定要删除此订单吗"
            placement="topRight"
            onConfirm={() => confirm(record.orderId)}
            okText="Yes"
            cancelText="No"
          >
            <a>删除</a>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const confirm = async (id: number) => {
    const res = await deleteOrder(id);
    if (res.code === 200) {
      api.success({
        message: "删除成功",
      });
      setPagination((pre) => ({
        ...pre,
        current: 1,
      }));
    } else {
      api.error({
        message: res.message || "删除失败",
      });
    }
  };

  const fetchOrders = async () => {
    setLoading(true);
    const queryParams = {
      ...searchParams,
      ...pagination,
    };
    try {
      const res = await getOrder(queryParams);
      if (res.code === 200) {
        setTableList(res.data.list);
        setTotal(res.data.pagination.total);
      }
    } catch (error) {
      console.error("加载订单失败:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (values: any) => {
    try {
      // 处理日期范围
      const [startDate, endDate] = values.date || [];
      const params = {
        ...values,
        startDate: startDate?.format("YYYY-MM-DD"),
        endDate: endDate?.format("YYYY-MM-DD"),
      };
      delete params.date; // 移除date字段

      // 保存处理后的搜索条件并重置页码
      setSearchParams(params);
      setPagination((prev) => ({ ...prev, current: 1 }));
    } catch (error) {
      api.error({
        message: "查询失败，请重试",
      });
      console.error("查询订单失败:", error);
    } finally {
      api.destroy();
    }
  };

  const handleExport = async () => {
    setExportLoading(true);
    try {
      const params = { ...searchParams };
      console.log("导出API参数:", params);
      const response: any = await exportOrders(params);
      downloadBlobFile(response, "订单列表", "xlsx");
      api.open({
        type: "success",
        message: "导出成功",
        description: "订单列表已成功导出",
      });
    } catch (error) {
      console.error("导出失败:", error);
      api.open({
        type: "error",
        message: "导出失败",
        description: "订单列表导出失败，请重试",
      });
    } finally {
      setExportLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [pagination, searchParams]);

  return (
    <PageContainer>
      {contextHolder}
      <Card
        style={{
          marginBottom: 16,
        }}
        variant="borderless"
      >
        <Form
          form={form}
          onFinish={handleSearch}
          labelCol={{
            span: 5,
          }}
        >
          <Row gutter={24}>
            <Col xxl={8} xl={24}>
              <Form.Item label="日期" name="date">
                <RangePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>
            <Col xxl={8} xl={24}>
              <Form.Item label="客户姓名" name="customerName">
                <Input style={{ width: "100%" }} placeholder="请输入客户姓名" />
              </Form.Item>
            </Col>
            <Col xxl={8} xl={24}>
              <Form.Item label="电话" name="phoneNumber">
                <Input style={{ width: "100%" }} placeholder="请输入电话" />
              </Form.Item>
            </Col>
            <Col xxl={8} xl={24}>
              <Form.Item label="地址" name="address">
                <Input style={{ width: "100%" }} placeholder="请输入地址" />
              </Form.Item>
            </Col>
            <Col xxl={8} xl={24}>
              <Form.Item label="品类" name="category_id">
                <Select
                  allowClear
                  showSearch
                  placeholder="请选择品类"
                  optionFilterProp="label"
                  options={categories}
                  style={{
                    width: "100%",
                  }}
                />
              </Form.Item>
            </Col>
            <Col xxl={8} xl={24}>
              <Form.Item label="型号" name="model">
                <Input style={{ width: "100%" }} placeholder="请输入型号" />
              </Form.Item>
            </Col>
            <Col
              sm={24}
              style={{
                display: "flex",
                justifyContent: "flex-end",
                alignItems: "flex-end",
                paddingBottom: 16,
              }}
            >
              <Form.Item>
                <Space size="large">
                  <Button type="primary" htmlType="submit">
                    查询
                  </Button>
                  <Button htmlType="button" onClick={() => form.resetFields()}>
                    重置
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
      <Card variant="borderless">
        <Button
          style={{
            marginBottom: 16,
          }}
          type="primary"
          onClick={handleExport}
          loading={exportLoading}
        >
          导出订单
        </Button>
        <Table<API.OrderItem>
          loading={loading}
          columns={columns}
          dataSource={tableList}
          scroll={{ x: "max-content" }}
          pagination={{
            ...pagination,
            total,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条记录`,
          }}
          onChange={(pagination) => {
            setPagination((pre) => ({
              ...pre,
              current: pagination.current || 1,
              pageSize: pagination.pageSize || 10,
            }));
          }}
          bordered
        />
      </Card>
    </PageContainer>
  );
};

export default OrderManagement;
