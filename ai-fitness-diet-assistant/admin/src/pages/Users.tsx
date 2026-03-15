import React, { useEffect, useState } from 'react';
import { Table, Button, Input, Tag, Avatar, Space, Modal, Form, Select, message, Popconfirm } from 'antd';
import { UserOutlined, SearchOutlined, EditOutlined, LockOutlined, UnlockOutlined } from '@ant-design/icons';
import { userApi } from '../services/api';

const { Search } = Input;

const Users: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [searchText, setSearchText] = useState('');
  const [editModalVisible, setEditModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [form] = Form.useForm();

  useEffect(() => {
    fetchUsers();
  }, [pagination.current, pagination.pageSize]);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response: any = await userApi.getUsers({
        page: pagination.current,
        limit: pagination.pageSize,
      });
      
      if (response.success) {
        setUsers(response.data.users);
        setPagination({
          ...pagination,
          total: response.data.pagination.total,
        });
      }
      setLoading(false);
    } catch (error) {
      console.error('获取用户列表失败:', error);
      setLoading(false);
    }
  };

  const handleTableChange = (newPagination: any) => {
    setPagination({
      ...pagination,
      current: newPagination.current,
      pageSize: newPagination.pageSize,
    });
  };

  const handleSearch = (value: string) => {
    setSearchText(value);
    // 这里可以实现搜索逻辑
  };

  const handleEdit = (record: any) => {
    setEditingUser(record);
    form.setFieldsValue({
      nickname: record.nickname,
      role: record.role,
      fitnessGoal: record.fitnessGoal,
      activityLevel: record.activityLevel,
    });
    setEditModalVisible(true);
  };

  const handleUpdateUser = async (values: any) => {
    try {
      const response: any = await userApi.updateProfile({
        ...values,
        userId: editingUser.id,
      });
      
      if (response.success) {
        message.success('用户更新成功');
        setEditModalVisible(false);
        fetchUsers();
      }
    } catch (error) {
      console.error('更新用户失败:', error);
    }
  };

  const handleToggleStatus = async (record: any) => {
    try {
      const response: any = await userApi.updateUserStatus(record.id, !record.isActive);
      
      if (response.success) {
        message.success(record.isActive ? '用户已禁用' : '用户已启用');
        fetchUsers();
      }
    } catch (error) {
      console.error('更新用户状态失败:', error);
    }
  };

  const getFitnessGoalLabel = (goal: string) => {
    const goalMap: Record<string, string> = {
      'lose_weight': '减脂',
      'build_muscle': '增肌',
      'maintain': '保持',
      'improve_endurance': '提升耐力',
    };
    return goalMap[goal] || goal;
  };

  const getActivityLevelLabel = (level: string) => {
    const levelMap: Record<string, string> = {
      'sedentary': '久坐',
      'light': '轻度活动',
      'moderate': '中度活动',
      'active': '高度活动',
      'very_active': '极度活动',
    };
    return levelMap[level] || level;
  };

  const columns = [
    {
      title: '用户',
      dataIndex: 'nickname',
      key: 'nickname',
      render: (_: any, record: any) => (
        <Space>
          <Avatar src={record.avatar} icon={<UserOutlined />} />
          <div>
            <div>{record.nickname || '未设置昵称'}</div>
            <div style={{ fontSize: 12, color: '#8c8c8c' }}>{record.email}</div>
          </div>
        </Space>
      ),
    },
    {
      title: '角色',
      dataIndex: 'role',
      key: 'role',
      render: (role: string) => (
        <Tag color={role === 'admin' ? 'red' : 'blue'}>
          {role === 'admin' ? '管理员' : '普通用户'}
        </Tag>
      ),
    },
    {
      title: '健身目标',
      dataIndex: 'fitnessGoal',
      key: 'fitnessGoal',
      render: (goal: string) => getFitnessGoalLabel(goal),
    },
    {
      title: '活动水平',
      dataIndex: 'activityLevel',
      key: 'activityLevel',
      render: (level: string) => getActivityLevelLabel(level),
    },
    {
      title: '身体数据',
      key: 'bodyData',
      render: (_: any, record: any) => (
        <div>
          {record.height && <span>身高: {record.height}cm </span>}
          {record.weight && <span>体重: {record.weight}kg</span>}
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'success' : 'error'}>
          {isActive ? '正常' : '禁用'}
        </Tag>
      ),
    },
    {
      title: '注册时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => new Date(date).toLocaleDateString(),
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
          >
            编辑
          </Button>
          <Popconfirm
            title={record.isActive ? '禁用用户' : '启用用户'}
            description={record.isActive ? '确定要禁用该用户吗？' : '确定要启用该用户吗？'}
            onConfirm={() => handleToggleStatus(record)}
            okText="确定"
            cancelText="取消"
          >
            <Button
              type="text"
              danger={record.isActive}
              icon={record.isActive ? <LockOutlined /> : <UnlockOutlined />}
            >
              {record.isActive ? '禁用' : '启用'}
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">用户管理</h1>
        <Space>
          <Search
            placeholder="搜索用户"
            allowClear
            enterButton={<SearchOutlined />}
            onSearch={handleSearch}
            style={{ width: 300 }}
          />
          <Button type="primary">导出数据</Button>
        </Space>
      </div>

      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        loading={loading}
        pagination={{
          ...pagination,
          showSizeChanger: true,
          showQuickJumper: true,
          showTotal: (total) => `共 ${total} 条记录`,
        }}
        onChange={handleTableChange}
      />

      <Modal
        title="编辑用户"
        open={editModalVisible}
        onCancel={() => setEditModalVisible(false)}
        onOk={() => form.submit()}
        okText="保存"
        cancelText="取消"
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleUpdateUser}
        >
          <Form.Item
            label="昵称"
            name="nickname"
            rules={[{ required: true, message: '请输入昵称' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="角色"
            name="role"
            rules={[{ required: true, message: '请选择角色' }]}
          >
            <Select>
              <Select.Option value="user">普通用户</Select.Option>
              <Select.Option value="admin">管理员</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="健身目标"
            name="fitnessGoal"
          >
            <Select>
              <Select.Option value="lose_weight">减脂</Select.Option>
              <Select.Option value="build_muscle">增肌</Select.Option>
              <Select.Option value="maintain">保持</Select.Option>
              <Select.Option value="improve_endurance">提升耐力</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="活动水平"
            name="activityLevel"
          >
            <Select>
              <Select.Option value="sedentary">久坐</Select.Option>
              <Select.Option value="light">轻度活动</Select.Option>
              <Select.Option value="moderate">中度活动</Select.Option>
              <Select.Option value="active">高度活动</Select.Option>
              <Select.Option value="very_active">极度活动</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Users;
