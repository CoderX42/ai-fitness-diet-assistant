import React, { useEffect, useState } from 'react';
import { Row, Col, Card, Statistic, List, Avatar, Tag, Skeleton, message } from 'antd';
import {
  UserOutlined,
  FireOutlined,
  HeartOutlined,
  ShoppingOutlined,
  RobotOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  TrophyOutlined,
  CalendarOutlined,
  TeamOutlined,
} from '@ant-design/icons';
import ReactECharts from 'echarts-for-react';
import { api } from '../services/api';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    users: { total: 0, newToday: 0, activeToday: 0 },
    workouts: { total: 0, today: 0, completed: 0, completionRate: 0 },
    plans: { workoutPlans: { total: 0, active: 0 }, mealPlans: { total: 0, active: 0 } },
    recipes: { total: 0, system: 0 },
  });
  const [charts, setCharts] = useState({
    dailyWorkouts: [],
    dailyNewUsers: [],
  });
  const [recentUsers, setRecentUsers] = useState([]);
  const [recentAnalysis, setRecentAnalysis] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // 获取系统统计
      const statsRes: any = await api.get('/stats/system');
      if (statsRes.success) {
        setStats(statsRes.data);
        setCharts(statsRes.data.charts);
      }

      // 获取最近用户
      const usersRes: any = await api.get('/users?page=1&limit=5');
      if (usersRes.success) {
        setRecentUsers(usersRes.data.users);
      }

      // 获取最近AI分析
      const aiRes: any = await api.get('/ai/history?page=1&limit=5');
      if (aiRes.success) {
        setRecentAnalysis(aiRes.data.list);
      }

      setLoading(false);
    } catch (error) {
      console.error('获取仪表盘数据失败:', error);
      message.error('获取数据失败');
      setLoading(false);
    }
  };

  // 用户增长趋势图配置
  const userGrowthOption = {
    title: {
      text: '用户增长趋势',
      left: 'center',
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: charts.dailyNewUsers.map((item: any) => item.date.slice(5)),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        data: charts.dailyNewUsers.map((item: any) => item.count),
        type: 'line',
        smooth: true,
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(24, 144, 255, 0.3)' },
              { offset: 1, color: 'rgba(24, 144, 255, 0.05)' },
            ],
          },
        },
        itemStyle: {
          color: '#1890ff',
        },
      },
    ],
  };

  // 训练活跃度图配置
  const workoutActivityOption = {
    title: {
      text: '训练活跃度',
      left: 'center',
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      type: 'category',
      data: charts.dailyWorkouts.map((item: any) => item.date.slice(5)),
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        data: charts.dailyWorkouts.map((item: any) => item.count),
        type: 'bar',
        itemStyle: {
          color: '#52c41a',
        },
      },
    ],
  };

  // AI分析类型分布图配置
  const aiAnalysisOption = {
    title: {
      text: 'AI分析类型分布',
      left: 'center',
    },
    tooltip: {
      trigger: 'item',
    },
    legend: {
      orient: 'vertical',
      left: 'left',
    },
    series: [
      {
        type: 'pie',
        radius: '50%',
        data: [
          { value: recentAnalysis.filter((a: any) => a.type === 'body_data').length, name: '身体数据分析' },
          { value: recentAnalysis.filter((a: any) => a.type === 'meal_plan').length, name: '饮食计划' },
          { value: recentAnalysis.filter((a: any) => a.type === 'workout_plan').length, name: '训练计划' },
          { value: recentAnalysis.filter((a: any) => a.type === 'comprehensive').length, name: '综合分析' },
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

  const getAnalysisTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      'body_data': '身体数据分析',
      'meal_plan': '饮食计划',
      'workout_plan': '训练计划',
      'comprehensive': '综合分析',
    };
    return typeMap[type] || type;
  };

  const getAnalysisTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      'body_data': 'blue',
      'meal_plan': 'green',
      'workout_plan': 'orange',
      'comprehensive': 'purple',
    };
    return colorMap[type] || 'default';
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">仪表盘</h1>
      </div>

      {/* 统计卡片 */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={stats.users.total}
              prefix={<TeamOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
            <div style={{ marginTop: 8 }}>
              <Tag color="success">
                <ArrowUpOutlined /> 今日新增 {stats.users.newToday}
              </Tag>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="总训练次数"
              value={stats.workouts.total}
              prefix={<TrophyOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
            <div style={{ marginTop: 8 }}>
              <Tag color="success">
                今日 {stats.workouts.today} 次
              </Tag>
              <span style={{ color: '#8c8c8c', fontSize: 12, marginLeft: 8 }}>
                完成率 {stats.workouts.completionRate}%
              </span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="活跃计划"
              value={stats.plans.workoutPlans.active + stats.plans.mealPlans.active}
              prefix={<CalendarOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
            <div style={{ marginTop: 8 }}>
              <span style={{ color: '#8c8c8c', fontSize: 12 }}>
                训练计划 {stats.plans.workoutPlans.active} / {stats.plans.workoutPlans.total}
              </span>
              <br />
              <span style={{ color: '#8c8c8c', fontSize: 12 }}>
                饮食计划 {stats.plans.mealPlans.active} / {stats.plans.mealPlans.total}
              </span>
            </div>
          </Card>
        </Col>
        <Col xs={24} sm={12} lg={6}>
          <Card>
            <Statistic
              title="食谱总数"
              value={stats.recipes.total}
              prefix={<HeartOutlined />}
              valueStyle={{ color: '#722ed1' }}
            />
            <div style={{ marginTop: 8 }}>
              <span style={{ color: '#8c8c8c', fontSize: 12 }}>
                系统食谱 {stats.recipes.system} 个
              </span>
            </div>
          </Card>
        </Col>
      </Row>

      {/* 图表区域 */}
      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <Card>
            <ReactECharts option={userGrowthOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card>
            <ReactECharts option={workoutActivityOption} style={{ height: 300 }} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
        <Col xs={24} lg={12}>
          <Card>
            <ReactECharts option={aiAnalysisOption} style={{ height: 300 }} />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card title="快速操作">
            <Row gutter={[16, 16]}>
              <Col span={12}>
                <Card.Grid style={{ width: '100%', textAlign: 'center' }}>
                  <RobotOutlined style={{ fontSize: 24, color: '#1890ff' }} />
                  <div style={{ marginTop: 8 }}>AI生成食谱</div>
                </Card.Grid>
              </Col>
              <Col span={12}>
                <Card.Grid style={{ width: '100%', textAlign: 'center' }}>
                  <TrophyOutlined style={{ fontSize: 24, color: '#52c41a' }} />
                  <div style={{ marginTop: 8 }}>AI生成训练计划</div>
                </Card.Grid>
              </Col>
              <Col span={12}>
                <Card.Grid style={{ width: '100%', textAlign: 'center' }}>
                  <UserOutlined style={{ fontSize: 24, color: '#faad14' }} />
                  <div style={{ marginTop: 8 }}>用户管理</div>
                </Card.Grid>
              </Col>
              <Col span={12}>
                <Card.Grid style={{ width: '100%', textAlign: 'center' }}>
                  <HeartOutlined style={{ fontSize: 24, color: '#722ed1' }} />
                  <div style={{ marginTop: 8 }}>食谱管理</div>
                </Card.Grid>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>

      {/* 最近活动 */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card
            title="最近注册用户"
            extra={<a href="/users">查看全部</a>}
          >
            <List
              loading={loading}
              dataSource={recentUsers}
              renderItem={(item: any) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar src={item.avatar} icon={<UserOutlined />} />}
                    title={item.nickname || item.email}
                    description={
                      <div>
                        <span>{item.email}</span>
                        <Tag color={item.isActive ? 'success' : 'error'} style={{ marginLeft: 8 }}>
                          {item.isActive ? '正常' : '禁用'}
                        </Tag>
                      </div>
                    }
                  />
                  <div style={{ color: '#8c8c8c' }}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card
            title="最近AI分析"
            extra={<a href="/ai-analysis">查看全部</a>}
          >
            <List
              loading={loading}
              dataSource={recentAnalysis}
              renderItem={(item: any) => (
                <List.Item>
                  <List.Item.Meta
                    avatar={<Avatar icon={<RobotOutlined />} style={{ backgroundColor: '#722ed1' }} />}
                    title={getAnalysisTypeLabel(item.type)}
                    description={
                      <div>
                        <Tag color={getAnalysisTypeColor(item.type)}>
                          {getAnalysisTypeLabel(item.type)}
                        </Tag>
                        {item.isApplied && (
                          <Tag color="success">已应用</Tag>
                        )}
                      </div>
                    }
                  />
                  <div style={{ color: '#8c8c8c' }}>
                    {new Date(item.createdAt).toLocaleDateString()}
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
