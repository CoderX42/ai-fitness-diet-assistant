import React, { useState } from 'react';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, ShoppingCartOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Space, Modal, Form, Select, message } from 'antd';

const { Search } = Input;
const { Option } = Select;

const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
};

const mockShoppingLists = [
  { id: '1', name: '减脂周采购清单', user: '健身达人', items: 15, completed: 12, total: 280, status: 'active', createdAt: '2024-01-07' },
  { id: '2', name: '增肌食材清单', user: '力量训练者', items: 20, completed: 20, total: 450, status: 'completed', createdAt: '2024-01-06' },
  { id: '3', name: '素食采购清单', user: '健康饮食家', items: 10, completed: 5, total: 150, status: 'active', createdAt: '2024-01-05' },
];

const ShoppingLists: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [form] = Form.useForm();

  const handleModalOk = () => {
    form.validateFields().then(() => {
      message.success('创建成功');
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: '清单名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-xs text-gray-400">{record.user}</div>
        </div>
      ),
    },
    {
      title: '商品数量',
      dataIndex: 'items',
      key: 'items',
      render: (items: number, record: any) => (
        <span>{record.completed}/{items}</span>
      ),
    },
    {
      title: '预计金额',
      dataIndex: 'total',
      key: 'total',
      render: (total: number) => `¥${total}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'completed' ? 'success' : 'processing'}>
          {status === 'completed' ? '已完成' : '进行中'}
        </Tag>
      ),
    },
    {
      title: '创建时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="text" icon={<EditOutlined />} />
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">采购清单</h1>
          <p className="text-sm text-gray-400 mt-1">管理用户采购清单</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsModalVisible(true)} style={{ backgroundColor: THEME.primary }}>
          创建清单
        </Button>
      </div>

      <Card className="mb-4">
        <Search placeholder="搜索清单" allowClear enterButton={<SearchOutlined />} size="large" style={{ width: 400 }} />
      </Card>

      <Card>
        <Table dataSource={mockShoppingLists} columns={columns} rowKey="id" />
      </Card>

      <Modal
        title="创建采购清单"
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="清单名称" rules={[{ required: true }]}>
            <Input placeholder="请输入清单名称" />
          </Form.Item>
          <Form.Item name="items" label="商品">
            <Select mode="tags" placeholder="添加商品">
              <Option value="鸡胸肉">鸡胸肉</Option>
              <Option value="鸡蛋">鸡蛋</Option>
              <Option value="牛奶">牛奶</Option>
              <Option value="燕麦">燕麦</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default ShoppingLists;
