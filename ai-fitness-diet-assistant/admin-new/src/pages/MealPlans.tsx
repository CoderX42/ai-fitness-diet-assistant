import React, { useState } from 'react';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, CalendarOutlined, UserOutlined } from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Space, Modal, Form, Select, message } from 'antd';

const { Search } = Input;
const { Option } = Select;
const { TextArea } = Input;

const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
};

const mockMealPlans = [
  { id: '1', name: '7天减脂饮食计划', description: '科学搭配，健康减脂', days: 7, calories: 1800, users: 1250, status: 'active', tags: ['减脂', '低卡'] },
  { id: '2', name: '增肌高蛋白计划', description: '高蛋白饮食，助力增肌', days: 14, calories: 2800, users: 890, status: 'active', tags: ['增肌', '高蛋白'] },
  { id: '3', name: '素食健康计划', description: '均衡营养的素食方案', days: 7, calories: 2000, users: 450, status: 'inactive', tags: ['素食', '健康'] },
];

const MealPlans: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [form] = Form.useForm();

  const handleEdit = (plan: any) => {
    setEditingPlan(plan);
    form.setFieldsValue(plan);
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingPlan(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(() => {
      message.success(editingPlan ? '更新成功' : '创建成功');
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: '计划名称',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div>
          <div className="font-medium">{name}</div>
          <div className="text-xs text-gray-400">{record.description}</div>
        </div>
      ),
    },
    {
      title: '天数',
      dataIndex: 'days',
      key: 'days',
      render: (days: number) => (
        <span className="flex items-center gap-1">
          <CalendarOutlined /> {days}天
        </span>
      ),
    },
    {
      title: '每日热量',
      dataIndex: 'calories',
      key: 'calories',
      render: (calories: number) => `${calories}千卡`,
    },
    {
      title: '标签',
      dataIndex: 'tags',
      key: 'tags',
      render: (tags: string[]) => (
        <div className="flex gap-1">
          {tags.map(tag => <Tag key={tag} size="small">{tag}</Tag>)}
        </div>
      ),
    },
    {
      title: '使用人数',
      dataIndex: 'users',
      key: 'users',
      render: (users: number) => (
        <span className="flex items-center gap-1">
          <UserOutlined /> {users}
        </span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '已上架' : '已下架'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">饮食计划</h1>
          <p className="text-sm text-gray-400 mt-1">管理和创建饮食计划</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd} style={{ backgroundColor: THEME.primary }}>
          创建计划
        </Button>
      </div>

      <Card className="mb-4">
        <Search placeholder="搜索饮食计划" allowClear enterButton={<SearchOutlined />} size="large" style={{ width: 400 }} />
      </Card>

      <Card>
        <Table dataSource={mockMealPlans} columns={columns} rowKey="id" />
      </Card>

      <Modal
        title={editingPlan ? '编辑饮食计划' : '创建饮食计划'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="计划名称" rules={[{ required: true }]}>
            <Input placeholder="请输入计划名称" />
          </Form.Item>
          <Form.Item name="description" label="计划描述">
            <TextArea rows={2} placeholder="请输入计划描述" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="days" label="计划天数" rules={[{ required: true }]}>
              <InputNumber min={1} max={30} style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item name="calories" label="每日热量(千卡)" rules={[{ required: true }]}>
              <InputNumber min={1000} max={5000} style={{ width: '100%' }} />
            </Form.Item>
          </div>
          <Form.Item name="tags" label="标签">
            <Select mode="tags" placeholder="输入标签后回车">
              <Option value="减脂">减脂</Option>
              <Option value="增肌">增肌</Option>
              <Option value="素食">素食</Option>
              <Option value="高蛋白">高蛋白</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default MealPlans;
