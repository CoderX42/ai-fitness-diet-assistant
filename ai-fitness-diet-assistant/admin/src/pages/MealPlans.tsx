import React from 'react';
import { Table, Button, Tag, Space, Card, List } from 'antd';
import { PlusOutlined, ShoppingCartOutlined } from '@ant-design/icons';

const MealPlans: React.FC = () => {
  const columns = [
    {
      title: '计划名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '目标',
      dataIndex: 'goal',
      key: 'goal',
    },
    {
      title: '天数',
      dataIndex: 'durationDays',
      key: 'durationDays',
      render: (days: number) => `${days}天`,
    },
    {
      title: '每日热量',
      dataIndex: 'dailyCalories',
      key: 'dailyCalories',
      render: (calories: number) => `${calories} kcal`,
    },
    {
      title: '宏量营养素',
      key: 'macroRatio',
      render: (record: any) => (
        <Space>
          <Tag color="blue">蛋白质 {record.macroRatio?.protein}%</Tag>
          <Tag color="green">碳水 {record.macroRatio?.carbs}%</Tag>
          <Tag color="orange">脂肪 {record.macroRatio?.fat}%</Tag>
        </Space>
      ),
    },
    {
      title: 'AI生成',
      dataIndex: 'isAIGenerated',
      key: 'isAIGenerated',
      render: (isAI: boolean) => (
        <Tag color={isAI ? 'purple' : 'default'}>
          {isAI ? 'AI生成' : '手动创建'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="text">查看</Button>
          <Button type="text" icon={<ShoppingCartOutlined />}>
            采购清单
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">饮食计划管理</h1>
        <Button type="primary" icon={<PlusOutlined />}>
          创建计划
        </Button>
      </div>

      <Card>
        <Table
          columns={columns}
          dataSource={[]}
          rowKey="id"
        />
      </Card>
    </div>
  );
};

export default MealPlans;
