import React, { useState } from 'react';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, TrophyOutlined, UserOutlined, CalendarOutlined } from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Space, Modal, Form, Select, DatePicker, Progress, message } from 'antd';
import dayjs from 'dayjs';

const { Search } = Input;
const { Option } = Select;
const { RangePicker } = DatePicker;
const { TextArea } = Input;

const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
};

const mockChallenges = [
  { id: '1', title: '21天减脂挑战', description: '每天30分钟运动，科学饮食', coverImage: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400', type: 'combined', difficulty: 'medium', duration: 21, participants: 1250, startDate: '2024-01-01', endDate: '2024-01-21', status: 'active', reward: { points: 500, badge: '减脂达人' } },
  { id: '2', title: '7天马甲线挑战', description: '核心训练专项计划', coverImage: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400', type: 'workout', difficulty: 'hard', duration: 7, participants: 890, startDate: '2024-01-08', endDate: '2024-01-14', status: 'upcoming', reward: { points: 300, badge: '核心王者' } },
  { id: '3', title: '30天健康饮食', description: '养成健康饮食习惯', coverImage: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=400', type: 'diet', difficulty: 'easy', duration: 30, participants: 2100, startDate: '2023-12-01', endDate: '2023-12-30', status: 'ended', reward: { points: 400, badge: '健康达人' } },
];

const Challenges: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingChallenge, setEditingChallenge] = useState<any>(null);
  const [form] = Form.useForm();

  const handleEdit = (challenge: any) => {
    setEditingChallenge(challenge);
    form.setFieldsValue({
      ...challenge,
      dates: [dayjs(challenge.startDate), dayjs(challenge.endDate)],
    });
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingChallenge(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(() => {
      message.success(editingChallenge ? '更新成功' : '创建成功');
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: '挑战',
      dataIndex: 'title',
      key: 'title',
      render: (title: string, record: any) => (
        <div className="flex items-center gap-3">
          <img src={record.coverImage} alt={title} className="w-16 h-16 rounded-lg object-cover" />
          <div>
            <div className="font-medium">{title}</div>
            <div className="text-xs text-gray-400">{record.description}</div>
          </div>
        </div>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const map: Record<string, string> = { workout: '训练', diet: '饮食', combined: '综合' };
        return <Tag color="blue">{map[type]}</Tag>;
      },
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (difficulty: string) => {
        const map: Record<string, { color: string; text: string }> = {
          easy: { color: 'success', text: '简单' },
          medium: { color: 'warning', text: '中等' },
          hard: { color: 'error', text: '困难' },
        };
        const { color, text } = map[difficulty];
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '参与人数',
      dataIndex: 'participants',
      key: 'participants',
      render: (participants: number) => (
        <span className="flex items-center gap-1">
          <UserOutlined /> {participants.toLocaleString()}
        </span>
      ),
    },
    {
      title: '时间',
      key: 'time',
      render: (_: any, record: any) => (
        <div className="text-sm">
          <div className="flex items-center gap-1">
            <CalendarOutlined /> {record.duration}天
          </div>
          <div className="text-gray-400 text-xs mt-1">
            {record.startDate} ~ {record.endDate}
          </div>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => {
        const map: Record<string, { color: string; text: string }> = {
          active: { color: 'success', text: '进行中' },
          upcoming: { color: 'blue', text: '即将开始' },
          ended: { color: 'default', text: '已结束' },
        };
        const { color, text } = map[status];
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '奖励',
      key: 'reward',
      render: (_: any, record: any) => (
        <div className="text-sm">
          <div className="flex items-center gap-1 text-orange-500">
            <TrophyOutlined /> {record.reward.points}积分
          </div>
          <div className="text-gray-400 text-xs mt-1">{record.reward.badge}</div>
        </div>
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
          <h1 className="text-2xl font-bold">挑战管理</h1>
          <p className="text-sm text-gray-400 mt-1">管理和创建挑战活动</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd} style={{ backgroundColor: THEME.primary }}>
          创建挑战
        </Button>
      </div>

      <Card className="mb-4">
        <Search placeholder="搜索挑战" allowClear enterButton={<SearchOutlined />} size="large" style={{ width: 400 }} />
      </Card>

      <Card>
        <Table dataSource={mockChallenges} columns={columns} rowKey="id" />
      </Card>

      <Modal
        title={editingChallenge ? '编辑挑战' : '创建挑战'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label="挑战名称" rules={[{ required: true }]}>
            <Input placeholder="请输入挑战名称" />
          </Form.Item>
          <Form.Item name="description" label="挑战描述">
            <TextArea rows={2} placeholder="请输入挑战描述" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="type" label="类型" rules={[{ required: true }]}>
              <Select placeholder="请选择类型">
                <Option value="workout">训练</Option>
                <Option value="diet">饮食</Option>
                <Option value="combined">综合</Option>
              </Select>
            </Form.Item>
            <Form.Item name="difficulty" label="难度" rules={[{ required: true }]}>
              <Select placeholder="请选择难度">
                <Option value="easy">简单</Option>
                <Option value="medium">中等</Option>
                <Option value="hard">困难</Option>
              </Select>
            </Form.Item>
          </div>
          <Form.Item name="dates" label="活动时间" rules={[{ required: true }]}>
            <RangePicker style={{ width: '100%' }} />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name={['reward', 'points']} label="积分奖励">
              <InputNumber min={0} style={{ width: '100%' }} placeholder="积分" />
            </Form.Item>
            <Form.Item name={['reward', 'badge']} label="徽章名称">
              <Input placeholder="徽章名称" />
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Challenges;
