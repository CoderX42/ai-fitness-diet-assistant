import React, { useEffect, useState } from 'react';
import { Table, Tag, Button, Card, Descriptions, Timeline, Spin } from 'antd';
import { RobotOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons';
import { aiApi } from '../services/api';
import dayjs from 'dayjs';

const AIAnalysis: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [analysisList, setAnalysisList] = useState([]);
  const [selectedAnalysis, setSelectedAnalysis] = useState<any>(null);

  useEffect(() => {
    fetchAnalysisList();
  }, []);

  const fetchAnalysisList = async () => {
    try {
      setLoading(true);
      const response: any = await aiApi.getHistory({ page: 1, limit: 20 });
      if (response.success) {
        setAnalysisList(response.data.list);
      }
      setLoading(false);
    } catch (error) {
      console.error('获取AI分析列表失败:', error);
      setLoading(false);
    }
  };

  const getTypeLabel = (type: string) => {
    const typeMap: Record<string, string> = {
      'body_data': '身体数据分析',
      'meal_plan': '饮食计划',
      'workout_plan': '训练计划',
      'comprehensive': '综合分析',
    };
    return typeMap[type] || type;
  };

  const getTypeColor = (type: string) => {
    const colorMap: Record<string, string> = {
      'body_data': 'blue',
      'meal_plan': 'green',
      'workout_plan': 'orange',
      'comprehensive': 'purple',
    };
    return colorMap[type] || 'default';
  };

  const columns = [
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
      render: (type: string) => (
        <Tag color={getTypeColor(type)}>{getTypeLabel(type)}</Tag>
      ),
    },
    {
      title: '分析时间',
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '状态',
      dataIndex: 'isApplied',
      key: 'isApplied',
      render: (isApplied: boolean) => (
        <Tag icon={isApplied ? <CheckCircleOutlined /> : <ClockCircleOutlined />} 
             color={isApplied ? 'success' : 'default'}>
          {isApplied ? '已应用' : '未应用'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Button type="link" onClick={() => setSelectedAnalysis(record)}>
          查看详情
        </Button>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">AI分析记录</h1>
        <Button type="primary" icon={<RobotOutlined />}>
          新建分析
        </Button>
      </div>

      <div style={{ display: 'flex', gap: 24 }}>
        <div style={{ flex: 1 }}>
          <Card>
            <Table
              columns={columns}
              dataSource={analysisList}
              rowKey="id"
              loading={loading}
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </div>

        {selectedAnalysis && (
          <div style={{ width: 400 }}>
            <Card title="分析详情">
              <Descriptions column={1} size="small">
                <Descriptions.Item label="类型">
                  {getTypeLabel(selectedAnalysis.type)}
                </Descriptions.Item>
                <Descriptions.Item label="时间">
                  {dayjs(selectedAnalysis.createdAt).format('YYYY-MM-DD HH:mm')}
                </Descriptions.Item>
                <Descriptions.Item label="状态">
                  {selectedAnalysis.isApplied ? '已应用' : '未应用'}
                </Descriptions.Item>
              </Descriptions>

              <div style={{ marginTop: 16 }}>
                <h4>分析结果</h4>
                {selectedAnalysis.outputData?.analysis && (
                  <p>{selectedAnalysis.outputData.analysis}</p>
                )}
                
                {selectedAnalysis.outputData?.recommendations && (
                  <div>
                    <h4>建议</h4>
                    <Timeline
                      items={selectedAnalysis.outputData.recommendations.map((rec: string, index: number) => ({
                        children: rec,
                      }))}
                    />
                  </div>
                )}
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysis;
