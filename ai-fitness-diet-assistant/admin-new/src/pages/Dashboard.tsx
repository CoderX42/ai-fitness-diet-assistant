import React, { useState } from 'react';
import { 
  UserOutlined, 
  FireOutlined, 
  BookOutlined, 
  ShoppingCartOutlined,
  RiseOutlined,
  FallOutlined,
  TrophyOutlined,
  VideoCameraOutlined,
  TeamOutlined,
  StarOutlined,
  ThunderboltOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  ClockCircleOutlined
} from '@ant-design/icons';
import { Card, Statistic, DatePicker, Table, Tag, Avatar, Progress, Row, Col } from 'antd';
import dayjs from 'dayjs';

const { RangePicker } = DatePicker;

// 克莱因蓝主题色
const THEME = {
  primary: '#002FA7',
  primaryLight: '#4169E1',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
  info: '#1890FF',
  aiAccent: '#D8FF00',
};

// 模拟数据
const mockStats = {
  totalUsers: 12580,
  activeUsers: 3420,
  totalWorkouts: 8560,
  totalRecipes: 1280,
  totalShoppingLists: 3420,
  todayActiveUsers: 890,
  userGrowth: 12.5,
  workoutGrowth: 8.3,
  totalVideos: 320,
  satisfaction: 98,
  todayNewUsers: 45,
  todayWorkouts: 128,
};

const mockRecentUsers = [
  { id: '1', nickname: '健身达人', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100', email: 'user1@example.com', phone: '138****8888', createdAt: '2024-01-07T10:30:00', status: 'active' },
  { id: '2', nickname: '瑜伽爱好者', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100', email: 'user2@example.com', phone: '139****6666', createdAt: '2024-01-07T09:15:00', status: 'active' },
  { id: '3', nickname: '跑步小王', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100', email: 'user3@example.com', phone: '137****7777', createdAt: '2024-01-06T18:45:00', status: 'inactive' },
  { id: '4', nickname: '力量训练者', avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100', email: 'user4@example.com', phone: '136****5555', createdAt: '2024-01-06T14:20:00', status: 'active' },
  { id: '5', nickname: '健康饮食家', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100', email: 'user5@example.com', phone: '135****4444', createdAt: '2024-01-05T22:10:00', status: 'active' },
];

const mockPopularContent = [
  { id: '1', title: 'HIIT燃脂训练', type: 'workout', views: 12500, likes: 890, author: '张教练' },
  { id: '2', title: '健康早餐制作', type: 'recipe', views: 8300, likes: 650, author: '李厨师' },
  { id: '3', title: '瑜伽入门教程', type: 'video', views: 15200, likes: 1200, author: '王瑜伽师' },
  { id: '4', title: '增肌训练指南', type: 'workout', views: 9800, likes: 750, author: '刘教练' },
  { id: '5', title: '减脂食谱合集', type: 'recipe', views: 7200, likes: 520, author: '赵营养师' },
];

const mockActivityData = [
  { hour: '00:00', users: 120, workouts: 45 },
  { hour: '04:00', users: 80, workouts: 20 },
  { hour: '08:00', users: 450, workouts: 180 },
  { hour: '12:00', users: 680, workouts: 250 },
  { hour: '16:00', users: 520, workouts: 190 },
  { hour: '20:00', users: 890, workouts: 380 },
];

const Dashboard: React.FC = () => {
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>([
    dayjs().subtract(7, 'days'),
    dayjs(),
  ]);

  const recentUserColumns = [
    {
      title: '用户',
      dataIndex: 'nickname',
      key: 'nickname',
      render: (_: string, record: any) => (
        <div className="flex items-center gap-3">
          <Avatar src={record.avatar} size={40} />
          <div>
            <div className="font-medium">{record.nickname}</div>
            <div className="text-xs text-gray-400">{record.email}</div>
          </div>
        </div>
      ),
    },
    {
      title: '手机号',
      dataIndex: 'phone',
      key: 'phone',
    },
    {
      title: '注册时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm'),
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
  ];

  const popularContentColumns = [
    {
      title: '内容',
      dataIndex: 'title',
      key: 'title',
      render: (title: string, record: any) => (
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-xs text-gray-400">作者: {record.author}</div>
        </div>
      ),
    },
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => {
        const typeMap: Record<string, { color: string; text: string }> = {
          workout: { color: THEME.primary, text: '训练' },
          recipe: { color: THEME.success, text: '食谱' },
          video: { color: THEME.warning, text: '视频' },
        };
        const { color, text } = typeMap[type] || { color: 'default', text: type };
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '浏览量',
      dataIndex: 'views',
      key: 'views',
      render: (views: number) => views.toLocaleString(),
    },
    {
      title: '点赞',
      dataIndex: 'likes',
      key: 'likes',
      render: (likes: number) => likes.toLocaleString(),
    },
  ];

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: THEME.primary, boxShadow: `0 4px 12px ${THEME.primaryShadow}` }}
          >
            <ThunderboltOutlined className="text-white text-xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'rgba(0,0,0,0.88)' }}>仪表盘</h1>
            <p className="text-sm text-gray-400">欢迎回来，查看今日数据概览</p>
          </div>
        </div>
        <RangePicker
          value={dateRange}
          onChange={(dates) => dates && setDateRange([dates[0]!, dates[1]!])}
        />
      </div>

      {/* 核心指标卡片 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-md transition-shadow">
            <Statistic
              title={<span className="text-gray-500">总用户数</span>}
              value={mockStats.totalUsers}
              prefix={<UserOutlined className="text-blue-500" />}
              suffix={
                <span className="text-green-500 text-sm ml-2">
                  <ArrowUpOutlined /> 12.5%
                </span>
              }
              valueStyle={{ fontSize: '28px', fontWeight: 600 }}
            />
            <div className="mt-2 text-xs text-gray-400">
              今日新增 <span className="text-green-500 font-medium">+{mockStats.todayNewUsers}</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-md transition-shadow">
            <Statistic
              title={<span className="text-gray-500">活跃用户数</span>}
              value={mockStats.activeUsers}
              prefix={<TeamOutlined className="text-purple-500" />}
              valueStyle={{ fontSize: '28px', fontWeight: 600, color: THEME.primary }}
            />
            <div className="mt-2 text-xs text-gray-400">
              今日活跃 <span className="text-blue-500 font-medium">{mockStats.todayActiveUsers}</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-md transition-shadow">
            <Statistic
              title={<span className="text-gray-500">总训练计划</span>}
              value={mockStats.totalWorkouts}
              prefix={<TrophyOutlined className="text-orange-500" />}
              suffix={
                <span className="text-green-500 text-sm ml-2">
                  <ArrowUpOutlined /> 8.3%
                </span>
              }
              valueStyle={{ fontSize: '28px', fontWeight: 600 }}
            />
            <div className="mt-2 text-xs text-gray-400">
              今日完成 <span className="text-orange-500 font-medium">{mockStats.todayWorkouts}</span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card className="hover:shadow-md transition-shadow">
            <Statistic
              title={<span className="text-gray-500">总食谱数</span>}
              value={mockStats.totalRecipes}
              prefix={<BookOutlined className="text-green-500" />}
              valueStyle={{ fontSize: '28px', fontWeight: 600, color: THEME.success }}
            />
            <div className="mt-2 text-xs text-gray-400">
              用户满意度 <span className="text-yellow-500 font-medium">{mockStats.satisfaction}%</span>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 次要指标 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col xs={24} sm={12} lg={8}>
          <Card className="hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">采购清单</p>
                <p className="text-2xl font-bold">{mockStats.totalShoppingLists.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <ShoppingCartOutlined className="text-xl text-blue-500" />
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">视频教程</p>
                <p className="text-2xl font-bold">{mockStats.totalVideos}</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <VideoCameraOutlined className="text-xl text-purple-500" />
              </div>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={8}>
          <Card className="hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm mb-1">用户满意度</p>
                <p className="text-2xl font-bold">{mockStats.satisfaction}%</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center">
                <StarOutlined className="text-xl text-yellow-500" />
              </div>
            </div>
            <Progress percent={mockStats.satisfaction} size="small" status="active" className="mt-3" />
          </Card>
        </Col>
      </Row>

      {/* 数据表格 */}
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={12}>
          <Card 
            title="最新注册用户" 
            extra={<a href="#" className="text-blue-500">查看全部</a>}
            className="hover:shadow-md transition-shadow"
          >
            <Table
              dataSource={mockRecentUsers}
              columns={recentUserColumns}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card 
            title="热门内容" 
            extra={<a href="#" className="text-blue-500">查看全部</a>}
            className="hover:shadow-md transition-shadow"
          >
            <Table
              dataSource={mockPopularContent}
              columns={popularContentColumns}
              rowKey="id"
              pagination={false}
              size="small"
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
