import React, { useEffect, useState } from 'react';
import { Table, Card, DatePicker, Button, Statistic, Row, Col } from 'antd';
import { Line } from '@ant-design/charts';
import { bodyDataApi } from '../services/api';
import dayjs from 'dayjs';

const BodyData: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [bodyDataList, setBodyDataList] = useState([]);
  const [stats, setStats] = useState<any>(null);
  const [dateRange, setDateRange] = useState<[dayjs.Dayjs, dayjs.Dayjs]>([
    dayjs().subtract(30, 'days'),
    dayjs(),
  ]);

  useEffect(() => {
    fetchData();
  }, [dateRange]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      const statsRes: any = await bodyDataApi.getStats({ days: 30 });
      if (statsRes.success) {
        setStats(statsRes.data.stats);
      }

      const listRes: any = await bodyDataApi.getList({
        page: 1,
        limit: 10,
        startDate: dateRange[0].format('YYYY-MM-DD'),
        endDate: dateRange[1].format('YYYY-MM-DD'),
      });
      
      if (listRes.success) {
        setBodyDataList(listRes.data.list);
      }
      
      setLoading(false);
    } catch (error) {
      console.error('获取身体数据失败:', error);
      setLoading(false);
    }
  };

  const columns = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      render: (date: string) => dayjs(date).format('YYYY-MM-DD'),
    },
    {
      title: '体重(kg)',
      dataIndex: 'weight',
      key: 'weight',
    },
    {
      title: '身高(cm)',
      dataIndex: 'height',
      key: 'height',
    },
    {
      title: 'BMI',
      dataIndex: 'bmi',
      key: 'bmi',
    },
    {
      title: '体脂率(%)',
      dataIndex: 'bodyFat',
      key: 'bodyFat',
    },
    {
      title: '肌肉量(kg)',
      dataIndex: 'muscleMass',
      key: 'muscleMass',
    },
  ];

  const weightData = stats?.weightTrend?.map((item: any) => ({
    date: dayjs(item.date).format('MM-DD'),
    value: item.value,
    type: '体重',
  })) || [];

  const config = {
    data: weightData,
    xField: 'date',
    yField: 'value',
    seriesField: 'type',
    smooth: true,
    animation: {
      appear: {
        animation: 'path-in',
        duration: 1000,
      },
    },
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">身体数据管理</h1>
        <DatePicker.RangePicker
          value={dateRange}
          onChange={(dates) => dates && setDateRange(dates as [dayjs.Dayjs, dayjs.Dayjs])}
        />
      </div>

      {stats && (
        <Row gutter={[24, 24]} style={{ marginBottom: 24 }}>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="当前体重"
                value={stats.weight?.current}
                suffix="kg"
                precision={1}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="体重变化"
                value={stats.weight?.change}
                suffix="kg"
                precision={1}
                valueStyle={{ color: (stats.weight?.change || 0) <= 0 ? '#52c41a' : '#ff4d4f' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="平均体重"
                value={stats.weight?.avg}
                suffix="kg"
                precision={1}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} lg={6}>
            <Card>
              <Statistic
                title="体脂率"
                value={stats.bodyFat?.current || 0}
                suffix="%"
                precision={1}
              />
            </Card>
          </Col>
        </Row>
      )}

      <Card title="体重趋势" style={{ marginBottom: 24 }}>
        <Line {...config} />
      </Card>

      <Card title="详细记录">
        <Table
          columns={columns}
          dataSource={bodyDataList}
          rowKey="id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>
    </div>
  );
};

export default BodyData;
