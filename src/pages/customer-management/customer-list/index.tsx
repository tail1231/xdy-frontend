import { useEffect, useState } from "react";
import {
  TableProps,
  Card,
  Col,
  Form,
  Input,
  Row,
  Space,
  Button,
  Table,
  notification,
} from "antd";
import { PageContainer } from "@ant-design/pro-components";
import { exportCustomers, getCustomers } from "@/services/customer";
import { downloadBlobFile } from "@/utils";

const CustomerList = () => {
  const [form] = Form.useForm();
  const [api, contextHolder] = notification.useNotification();
  const [tableList, setTableList] = useState<API.CustomerItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
  });
  const [searchParams, setSearchParams] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [exportLoading, setExportLoading] = useState(false);

  const columns: TableProps<API.CustomerItem>["columns"] = [
    {
      title: "日期",
      dataIndex: "createdAt",
      key: "createdAt",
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
      title: "购买力",
      dataIndex: "purchasePower",
      key: "purchasePower",
    },
    {
      title: "购买次数",
      dataIndex: "purchaseCount",
      key: "purchaseCount",
    },
  ];

  const onFinish = async (values: any) => {
    setLoading(true);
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

  const fetchCustomers = async () => {
    setLoading(true);
    const queryParams = {
      ...searchParams,
      ...pagination,
    };
    try {
      const res = await getCustomers(queryParams);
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

  const handleExport = async () => {
    setExportLoading(true);
    try {
      const response: any = await exportCustomers();
      downloadBlobFile(response, "客户列表", "xlsx");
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
    fetchCustomers();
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
          onFinish={onFinish}
          labelCol={{
            span: 5,
          }}
          wrapperCol={{
            span: 19,
          }}
        >
          <Row gutter={24}>
            <Col xxl={8} xl={24}>
              <Form.Item label="客户姓名" name="customerName">
                <Input style={{ width: "100%" }} placeholder="请输入用户名" />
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
        <Table<API.CustomerItem>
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

export default CustomerList;
