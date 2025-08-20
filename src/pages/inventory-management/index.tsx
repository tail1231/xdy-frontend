import React from 'react';
import { PageContainer } from '@ant-design/pro-components';
import { Card, Table, Button, Space } from 'antd';
import { PlusOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const InventoryList: React.FC = () => {
  const navigate = useNavigate();

  // 表格列配置
  const columns = [
    { title: 'ID', dataIndex: 'id', key: 'id' },
    { title: '商品名称', dataIndex: 'name', key: 'name' },
    { title: '类别', dataIndex: 'category', key: 'category' },
    { title: '库存数量', dataIndex: 'quantity', key: 'quantity' },
    { title: '单价', dataIndex: 'price', key: 'price' },
    { title: '操作', key: 'action', render: () => (
      <Space size="small">
        <Button type="text" icon={<EditOutlined />} onClick={() => navigate('/inventory-management/edit-inventory')}>编辑</Button>
        <Button type="text" icon={<EyeOutlined />}>查看</Button>
      </Space>
    )}
  ];

  // 模拟数据
  const data = [
    { id: '1', name: '商品A', category: '类别1', quantity: 100, price: '¥100' },
    { id: '2', name: '商品B', category: '类别2', quantity: 200, price: '¥200' },
  ];

  return (
    <PageContainer>
      <Card variant="borderless">
        <div style={{ marginBottom: 16, display: 'flex', justifyContent: 'flex-end' }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate('/inventory-management/edit-inventory')}>新增库存</Button>
        </div>
        <Table columns={columns} dataSource={data} rowKey="id" />
      </Card>
    </PageContainer>
  );
};

export default InventoryList;