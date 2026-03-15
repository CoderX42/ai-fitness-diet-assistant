import React from 'react';
import { Card, Statistic, Row, Col, DatePicker, Progress } from 'antd';
import { 
  UserOutlined, 
  FireOutlined, 
  RiseOutlined,
  TrophyOutlined,
  ClockCircleOutlined,
  HeartOutlined,
  ShoppingCartOutlined,
  VideoCameraOutlined
} from '@ant-design/icons';

const { RangePicker } = DatePicker;

const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
};

const Statistics: React.FC = () => {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">数据统计</h1>
          <p className="text-sm text-gray-400 mt-1">查看平台运营数据</p>
        </div>
        <RangePicker />
      </div>

      {/* 核心指标 */}
      <Row gutter={[16, 16]} className="mb-6">
        <Col span={6}>
          <Card>
            <Statistic
              title="总用户数"
              value={12580}
              prefix={<UserOutlined className="text-blue-500" />}
              suffix={<span className="text-green-500 text-sm"><RiseOutlined /> 12.5%</span>}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="活跃用户数"
              value={3420}
              prefix={<FireOutlined className="text-orange-500" />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="总训练次数"
              value={85600}
              prefix={<TrophyOutlined className="text-yellow-500" />}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="总消耗热量"
              value={25600000}
              prefix={<FireOutlined className="text-red-500" />}
              suffix="千卡"
            />
          </Card>
        </Col>
      </Row>

      {/* 详细统计 */}
      <Row gutter={[16, 16]}>
        <Col span={12}>
          <Card title="用户增长趋势">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-1">
                  <span>本周新增</span>
                  <span className="font-bold">+320</span>
                </div>
                <Progress percent={75} strokeColor={THEME.primary} />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>本月新增</span>
                  <span className="font-bold">+1,280</span>
                </div>
                <Progress percent={60} strokeColor={THEME.success} />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <span>活跃用户占比</span>
                  <span className="font-bold">27.2%</span>
                </div>
                <Progress percent={27.2} strokeColor={THEME.warning} />
              </div>
            </div>
          </Card>
        </Col>
        <Col span={12}>
          <Card title="内容统计">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <VideoCameraOutlined className="text-2xl text-blue-500 mb-2" />
                <p className="text-2xl font-bold">320</p>
                <p className="text-gray-500">视频教程</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <HeartOutlined className="text-2xl text-green-500 mb-2" />
                <p className="text-2xl font-bold">1,280</p>
                <p className="text-gray-500">食谱</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <TrophyOutlined className="text-2xl text-orange-500 mb-2" />
                <p className="text-2xl font-bold">8,560</p>
                <p className="text-gray-500">训练计划</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <ShoppingCartOutlined className="text-2xl text-purple-500 mb-2" />
                <p className="text-2xl font-bold">3,420</p>
                <p className="text-gray-500">采购清单</p>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
};

export default Statistics;
