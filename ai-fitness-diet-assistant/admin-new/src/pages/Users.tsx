import React, { useState } from 'react';
import { 
  UserOutlined, 
  SearchOutlined, 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  MoreOutlined,
  MailOutlined,
  PhoneOutlined,
  FireOutlined,
  TrophyOutlined
} from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Avatar, Space, Dropdown, Modal, Form, Select, DatePicker, message } from 'antd';
import dayjs from 'dayjs';

const { Search } = Input;
const { Option } = Select;

// 克莱因蓝主题色
const THEME = {
  primary: '#002FA7',
  primaryLight: '#4169E1',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
};

// 模拟用户数据
const mockUsers = [
  { 
    id: '1', 
    nickname: '健身达人', 
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', 
    email: 'user1@example.com', 
    phone: '13888888888',
    gender: 'male',
    age: 28,
    height: 175,
    weight: 70.5,
    points: 2580,
    level: 8,
    status: 'active',
    createdAt: '2024-01-01T10:30:00',
    lastLogin: '2024-01-07T15:20:00',
  },
  { 
    id: '2', 
    nickname: '瑜伽爱好者', 
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', 
    email: 'user2@example.com', 
    phone: '13966666666',
    gender: 'female',
    age: 25,
    height: 165,
    weight: 52,
    points: 1860,
    level: 6,
    status: 'active',
    createdAt: '2024-01-02T09:15:00',
    lastLogin: '2024-01-07T08:45:00',
  },
  { 
    id: '3', 
    nickname: '跑步小王', 
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100', 
    email: 'user3@example.com', 
    phone: '13777777777',
    gender: 'male',
    age: 32,
    height: 178,
    weight: 75,
    points: 3200,
    level: 10,
    status: 'active',
    createdAt: '2023-12-15T18:45:00',
    lastLogin: '2024-01-06T20:30:00',
  },
  { 
    id: '4', 
    nickname: '力量训练者', 
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100', 
    email: 'user4@example.com', 
    phone: '13655555555',
    gender: 'male',
    age: 30,
    height: 180,
    weight: 82,
    points: 4200,
    level: 12,
    status: 'inactive',
    createdAt: '2023-11-20T14:20:00',
    lastLogin: '2024-01-01T10:00:00',
  },
  { 
    id: '5', 
    nickname: '健康饮食家', 
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', 
    email: 'user5@example.com', 
    phone: '13544444444',
    gender: 'female',
    age: 27,
    height: 162,
    weight: 48,
    points: 1560,
    level: 5,
    status: 'active',
    createdAt: '2024-01-05T22:10:00',
    lastLogin: '2024-01-07T12:00:00',
  },
];

const Users: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [form] = Form.useForm();

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleDelete = (user: any) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除用户 "${user.nickname}" 吗？此操作不可恢复。`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('用户删除成功');
      },
    });
  };

  const handleEdit = (user: any) => {
    setEditingUser(user);
    form.setFieldsValue({
      ...user,
      createdAt: dayjs(user.createdAt),
    });
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingUser(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingUser) {
        message.success('用户更新成功');
      } else {
        message.success('用户创建成功');
      }
      setIsModalVisible(false);
    });
  };

  const filteredUsers = mockUsers.filter(user => 
    user.nickname.toLowerCase().includes(searchText.toLowerCase()) ||
    user.email.toLowerCase().includes(searchText.toLowerCase()) ||
    user.phone.includes(searchText)
  );

  const columns = [
    {
      title: '用户',
      dataIndex: 'nickname',
      key: 'nickname',
      render: (_: string, record: any) => (
        <div className="flex items-center gap-3">
          <Avatar src={record.avatar} size={48} />
          <div>
            <div className="font-medium text-base">{record.nickname}</div>
            <div className="text-xs text-gray-400">ID: {record.id}</div>
          </div>
        </div>
      ),
    },
    {
      title: '联系方式',
      key: 'contact',
      render: (_: any, record: any) => (
        <div>
          <div className="flex items-center gap-1 text-sm">
            <MailOutlined className="text-gray-400" />
            {record.email}
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-400 mt-1">
            <PhoneOutlined className="text-gray-400" />
            {record.phone}
          </div>
        </div>
      ),
    },
    {
      title: '身体数据',
      key: 'body',
      render: (_: any, record: any) => (
        <div className="text-sm">
          <div>{record.height}cm / {record.weight}kg</div>
          <div className="text-gray-400">{record.age}岁 · {record.gender === 'male' ? '男' : '女'}</div>
        </div>
      ),
    },
    {
      title: '等级/积分',
      key: 'level',
      render: (_: any, record: any) => (
        <div>
          <div className="flex items-center gap-1">
            <TrophyOutlined className="text-yellow-500" />
            <span className="font-medium">Lv.{record.level}</span>
          </div>
          <div className="flex items-center gap-1 text-sm text-gray-400 mt-1">
            <FireOutlined className="text-orange-500" />
            {record.points} 积分
          </div>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '活跃' : '离线'}
        </Tag>
      ),
    },
    {
      title: '注册时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            type="text" 
            icon={<EditOutlined />} 
            onClick={() => handleEdit(record)}
          />
          <Button 
            type="text" 
            danger 
            icon={<DeleteOutlined />} 
            onClick={() => handleDelete(record)}
          />
        </Space>
      ),
    },
  ];

  const menuItems = [
    { key: 'edit', label: '编辑', icon: <EditOutlined /> },
    { key: 'delete', label: '删除', icon: <DeleteOutlined />, danger: true },
  ];

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'rgba(0,0,0,0.88)' }}>用户管理</h1>
          <p className="text-sm text-gray-400 mt-1">管理系统所有用户信息</p>
        </div>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={handleAdd}
          style={{ backgroundColor: THEME.primary, borderColor: THEME.primary }}
        >
          添加用户
        </Button>
      </div>

      {/* 搜索栏 */}
      <Card className="mb-4">
        <div className="flex gap-4">
          <Search
            placeholder="搜索用户昵称、邮箱或手机号"
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={handleSearch}
            style={{ width: 400 }}
          />
          <Select defaultValue="all" style={{ width: 120 }} size="large">
            <Option value="all">全部状态</Option>
            <Option value="active">活跃</Option>
            <Option value="inactive">离线</Option>
          </Select>
          <Select defaultValue="all" style={{ width: 120 }} size="large">
            <Option value="all">全部性别</Option>
            <Option value="male">男</Option>
            <Option value="female">女</Option>
          </Select>
        </div>
      </Card>

      {/* 用户表格 */}
      <Card>
        <Table
          dataSource={filteredUsers}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            total: filteredUsers.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      {/* 编辑/添加弹窗 */}
      <Modal
        title={editingUser ? '编辑用户' : '添加用户'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form
          form={form}
          layout="vertical"
          className="mt-4"
        >
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="nickname"
              label="昵称"
              rules={[{ required: true, message: '请输入昵称' }]}
            >
              <Input placeholder="请输入昵称" />
            </Form.Item>
            <Form.Item
              name="email"
              label="邮箱"
              rules={[
                { required: true, message: '请输入邮箱' },
                { type: 'email', message: '邮箱格式不正确' }
              ]}
            >
              <Input placeholder="请输入邮箱" />
            </Form.Item>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="phone"
              label="手机号"
              rules={[{ required: true, message: '请输入手机号' }]}
            >
              <Input placeholder="请输入手机号" />
            </Form.Item>
            <Form.Item
              name="gender"
              label="性别"
              rules={[{ required: true, message: '请选择性别' }]}
            >
              <Select placeholder="请选择性别">
                <Option value="male">男</Option>
                <Option value="female">女</Option>
              </Select>
            </Form.Item>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <Form.Item
              name="age"
              label="年龄"
            >
              <Input type="number" placeholder="年龄" />
            </Form.Item>
            <Form.Item
              name="height"
              label="身高(cm)"
            >
              <Input type="number" placeholder="身高" />
            </Form.Item>
            <Form.Item
              name="weight"
              label="体重(kg)"
            >
              <Input type="number" placeholder="体重" />
            </Form.Item>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="level"
              label="等级"
            >
              <Input type="number" placeholder="等级" />
            </Form.Item>
            <Form.Item
              name="points"
              label="积分"
            >
              <Input type="number" placeholder="积分" />
            </Form.Item>
          </div>
          
          <Form.Item
            name="status"
            label="状态"
          >
            <Select placeholder="请选择状态">
              <Option value="active">活跃</Option>
              <Option value="inactive">离线</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Users;
