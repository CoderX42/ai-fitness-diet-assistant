import React, { useState } from 'react';
import { 
  KeyOutlined, 
  RobotOutlined, 
  CheckCircleOutlined, 
  CloseCircleOutlined,
  ThunderboltOutlined,
  SettingOutlined,
  HistoryOutlined,
  ApiOutlined,
  ExperimentOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  PlayCircleOutlined,
  Sparkles
} from '@ant-design/icons';
import { Card, Button, Table, Tag, Space, Modal, Form, Input, Select, Switch, message, Tabs, Alert } from 'antd';

const { TabPane } = Tabs;
const { TextArea } = Input;

// 克莱因蓝主题色
const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
  aiAccent: '#D8FF00',
};

// 模拟AI提供商数据
const mockProviders = [
  {
    id: '1',
    name: 'OpenAI GPT-4',
    type: 'openai',
    apiKey: 'sk-****8888',
    model: 'gpt-4',
    status: 'active',
    isDefault: true,
    lastUsed: '2024-01-07 15:30:00',
    usageCount: 12580,
  },
  {
    id: '2',
    name: 'Claude 3',
    type: 'claude',
    apiKey: 'sk-****6666',
    model: 'claude-3-opus',
    status: 'active',
    isDefault: false,
    lastUsed: '2024-01-06 10:15:00',
    usageCount: 3420,
  },
  {
    id: '3',
    name: 'DeepSeek',
    type: 'deepseek',
    apiKey: 'sk-****4444',
    model: 'deepseek-chat',
    status: 'inactive',
    isDefault: false,
    lastUsed: '2024-01-01 08:00:00',
    usageCount: 890,
  },
];

// 模拟AI使用记录
const mockUsageLogs = [
  { id: '1', type: '身体分析', provider: 'OpenAI GPT-4', user: '健身达人', time: '2024-01-07 15:30:00', status: 'success', duration: '2.5s' },
  { id: '2', type: '饮食建议', provider: 'OpenAI GPT-4', user: '瑜伽爱好者', time: '2024-01-07 14:20:00', status: 'success', duration: '3.2s' },
  { id: '3', type: '训练计划', provider: 'Claude 3', user: '跑步小王', time: '2024-01-07 12:10:00', status: 'success', duration: '4.1s' },
  { id: '4', type: '食谱生成', provider: 'OpenAI GPT-4', user: '健康饮食家', time: '2024-01-07 10:05:00', status: 'failed', duration: '10.5s' },
  { id: '5', type: '身体分析', provider: 'Claude 3', user: '力量训练者', time: '2024-01-06 18:30:00', status: 'success', duration: '2.8s' },
];

const AISettings: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isTestModalVisible, setIsTestModalVisible] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [editingProvider, setEditingProvider] = useState<any>(null);
  const [form] = Form.useForm();
  const [testForm] = Form.useForm();

  const handleAdd = () => {
    setEditingProvider(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleEdit = (provider: any) => {
    setEditingProvider(provider);
    form.setFieldsValue(provider);
    setIsModalVisible(true);
  };

  const handleDelete = (provider: any) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除AI提供商 "${provider.name}" 吗？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('删除成功');
      },
    });
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingProvider) {
        message.success('更新成功');
      } else {
        message.success('添加成功');
      }
      setIsModalVisible(false);
    });
  };

  const handleTest = () => {
    testForm.validateFields().then(values => {
      setIsTesting(true);
      setTimeout(() => {
        setIsTesting(false);
        message.success('连接测试成功！');
      }, 2000);
    });
  };

  const providerColumns = [
    {
      title: '提供商',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div className="flex items-center gap-2">
          <RobotOutlined className="text-lg" style={{ color: record.isDefault ? THEME.primary : '#999' }} />
          <div>
            <div className="font-medium">{name}</div>
            <div className="text-xs text-gray-400">{record.model}</div>
          </div>
        </div>
      ),
    },
    {
      title: 'API Key',
      dataIndex: 'apiKey',
      key: 'apiKey',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'error'}>
          {status === 'active' ? '正常' : '异常'}
        </Tag>
      ),
    },
    {
      title: '默认',
      dataIndex: 'isDefault',
      key: 'isDefault',
      render: (isDefault: boolean) => (
        isDefault ? <Tag color="blue">默认</Tag> : null
      ),
    },
    {
      title: '使用次数',
      dataIndex: 'usageCount',
      key: 'usageCount',
      render: (count: number) => count.toLocaleString(),
    },
    {
      title: '最后使用',
      dataIndex: 'lastUsed',
      key: 'lastUsed',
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

  const logColumns = [
    {
      title: '类型',
      dataIndex: 'type',
      key: 'type',
    },
    {
      title: '提供商',
      dataIndex: 'provider',
      key: 'provider',
    },
    {
      title: '用户',
      dataIndex: 'user',
      key: 'user',
    },
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
    },
    {
      title: '耗时',
      dataIndex: 'duration',
      key: 'duration',
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'success' ? 'success' : 'error'}>
          {status === 'success' ? '成功' : '失败'}
        </Tag>
      ),
    },
  ];

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: THEME.aiAccent }}
          >
            <Sparkles className="text-black text-xl" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: 'rgba(0,0,0,0.88)' }}>AI设置</h1>
            <p className="text-sm text-gray-400 mt-1">管理AI模型和API配置</p>
          </div>
        </div>
        <Space>
          <Button 
            icon={<ExperimentOutlined />} 
            onClick={() => setIsTestModalVisible(true)}
          >
            测试连接
          </Button>
          <Button 
            type="primary" 
            icon={<PlusOutlined />} 
            onClick={handleAdd}
            style={{ backgroundColor: THEME.primary, borderColor: THEME.primary }}
          >
            添加提供商
          </Button>
        </Space>
      </div>

      {/* 统计卡片 */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">今日调用</p>
              <p className="text-2xl font-bold">1,258</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <ThunderboltOutlined className="text-xl text-blue-500" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">成功率</p>
              <p className="text-2xl font-bold text-green-500">98.5%</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <CheckCircleOutlined className="text-xl text-green-500" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">平均耗时</p>
              <p className="text-2xl font-bold">3.2s</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
              <HistoryOutlined className="text-xl text-orange-500" />
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm">活跃提供商</p>
              <p className="text-2xl font-bold">2/3</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
              <ApiOutlined className="text-xl text-purple-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultActiveKey="providers">
        <TabPane tab="AI提供商" key="providers">
          <Card>
            <Table
              dataSource={mockProviders}
              columns={providerColumns}
              rowKey="id"
              pagination={false}
            />
          </Card>
        </TabPane>
        <TabPane tab="使用记录" key="logs">
          <Card>
            <Table
              dataSource={mockUsageLogs}
              columns={logColumns}
              rowKey="id"
              pagination={{ pageSize: 10 }}
            />
          </Card>
        </TabPane>
        <TabPane tab="系统设置" key="settings">
          <Card title="AI系统配置">
            <div className="space-y-6">
              <div className="flex items-center justify-between py-4 border-b">
                <div>
                  <p className="font-medium">启用AI功能</p>
                  <p className="text-sm text-gray-400">开启后用户可以使用AI分析功能</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-4 border-b">
                <div>
                  <p className="font-medium">自动选择最优模型</p>
                  <p className="text-sm text-gray-400">系统根据任务类型自动选择最合适的AI模型</p>
                </div>
                <Switch defaultChecked />
              </div>
              <div className="flex items-center justify-between py-4 border-b">
                <div>
                  <p className="font-medium">请求超时时间</p>
                  <p className="text-sm text-gray-400">AI请求的最大等待时间</p>
                </div>
                <Select defaultValue="30" style={{ width: 120 }}>
                  <Option value="10">10秒</Option>
                  <Option value="30">30秒</Option>
                  <Option value="60">60秒</Option>
                  <Option value="120">120秒</Option>
                </Select>
              </div>
              <div className="flex items-center justify-between py-4">
                <div>
                  <p className="font-medium">每日调用限制</p>
                  <p className="text-sm text-gray-400">每个用户每日最大AI调用次数</p>
                </div>
                <Select defaultValue="50" style={{ width: 120 }}>
                  <Option value="10">10次</Option>
                  <Option value="50">50次</Option>
                  <Option value="100">100次</Option>
                  <Option value="unlimited">无限制</Option>
                </Select>
              </div>
            </div>
          </Card>
        </TabPane>
      </Tabs>

      {/* 添加/编辑弹窗 */}
      <Modal
        title={editingProvider ? '编辑AI提供商' : '添加AI提供商'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item
            name="name"
            label="名称"
            rules={[{ required: true, message: '请输入名称' }]}
          >
            <Input placeholder="例如：OpenAI GPT-4" />
          </Form.Item>
          
          <Form.Item
            name="type"
            label="类型"
            rules={[{ required: true, message: '请选择类型' }]}
          >
            <Select placeholder="请选择类型">
              <Option value="openai">OpenAI</Option>
              <Option value="claude">Claude</Option>
              <Option value="deepseek">DeepSeek</Option>
              <Option value="moonshot">Moonshot</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="apiKey"
            label="API Key"
            rules={[{ required: true, message: '请输入API Key' }]}
          >
            <Input.Password placeholder="请输入API Key" />
          </Form.Item>
          
          <Form.Item
            name="model"
            label="模型"
            rules={[{ required: true, message: '请输入模型名称' }]}
          >
            <Input placeholder="例如：gpt-4" />
          </Form.Item>
          
          <Form.Item
            name="isDefault"
            label="设为默认"
            valuePropName="checked"
          >
            <Switch />
          </Form.Item>
        </Form>
      </Modal>

      {/* 测试连接弹窗 */}
      <Modal
        title="测试AI连接"
        open={isTestModalVisible}
        onOk={handleTest}
        onCancel={() => setIsTestModalVisible(false)}
        confirmLoading={isTesting}
        okText={isTesting ? '测试中...' : '开始测试'}
      >
        <Form form={testForm} layout="vertical" className="mt-4">
          <Form.Item
            name="provider"
            label="选择提供商"
            rules={[{ required: true, message: '请选择提供商' }]}
          >
            <Select placeholder="请选择要测试的AI提供商">
              {mockProviders.filter(p => p.status === 'active').map(p => (
                <Option key={p.id} value={p.id}>{p.name}</Option>
              ))}
            </Select>
          </Form.Item>
          
          <Form.Item
            name="prompt"
            label="测试提示词"
          >
            <TextArea 
              rows={3} 
              defaultValue="请用一句话介绍你自己"
              placeholder="输入测试提示词"
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default AISettings;
