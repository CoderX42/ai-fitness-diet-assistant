import React, { useState } from 'react';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  ThunderboltOutlined,
  ClockCircleOutlined,
  FireOutlined,
  PlayCircleOutlined,
  RobotOutlined
} from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Space, Modal, Form, Select, InputNumber, message, Tabs } from 'antd';

const { Search } = Input;
const { Option } = Select;
const { TabPane } = Tabs;
const { TextArea } = Input;

// 克莱因蓝主题色
const THEME = {
  primary: '#002FA7',
  primaryLight: '#4169E1',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
  aiAccent: '#D8FF00',
};

// 模拟训练计划数据
const mockWorkoutPlans = [
  {
    id: '1',
    name: '全身燃脂训练',
    description: '适合初学者的全身燃脂训练，包含热身、主训练和拉伸',
    duration: 30,
    calories: 350,
    difficulty: 'beginner',
    category: 'fat_loss',
    exercises: 8,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
    isActive: true,
    createdAt: '2024-01-01',
    author: '系统',
  },
  {
    id: '2',
    name: '核心力量训练',
    description: '专注核心肌群的力量训练，打造完美腹肌',
    duration: 20,
    calories: 200,
    difficulty: 'intermediate',
    category: 'strength',
    exercises: 6,
    image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400',
    isActive: true,
    createdAt: '2024-01-02',
    author: '张教练',
  },
  {
    id: '3',
    name: 'HIIT高强度间歇',
    description: '高强度间歇训练，快速燃脂提升心肺功能',
    duration: 25,
    calories: 400,
    difficulty: 'advanced',
    category: 'hiit',
    exercises: 10,
    image: 'https://images.unsplash.com/photo-1601422407692-ec4eeec1d9b3?w=400',
    isActive: true,
    createdAt: '2024-01-03',
    author: '李教练',
  },
  {
    id: '4',
    name: '瑜伽放松',
    description: '舒缓身心的瑜伽练习，适合运动后放松',
    duration: 45,
    calories: 150,
    difficulty: 'beginner',
    category: 'yoga',
    exercises: 12,
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400',
    isActive: true,
    createdAt: '2024-01-04',
    author: '王瑜伽师',
  },
  {
    id: '5',
    name: '上肢力量训练',
    description: '专注上肢肌肉的力量训练',
    duration: 40,
    calories: 280,
    difficulty: 'intermediate',
    category: 'strength',
    exercises: 10,
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=400',
    isActive: false,
    createdAt: '2024-01-05',
    author: '刘教练',
  },
];

// 模拟动作库数据
const mockExercises = [
  { id: '1', name: '俯卧撑', muscle: '胸部', difficulty: 'beginner', sets: 3, reps: '12-15' },
  { id: '2', name: '深蹲', muscle: '腿部', difficulty: 'beginner', sets: 3, reps: '15-20' },
  { id: '3', name: '平板支撑', muscle: '核心', difficulty: 'intermediate', sets: 3, reps: '30-60秒' },
  { id: '4', name: '引体向上', muscle: '背部', difficulty: 'advanced', sets: 3, reps: '8-12' },
  { id: '5', name: '哑铃弯举', muscle: '手臂', difficulty: 'beginner', sets: 3, reps: '12-15' },
];

const WorkoutPlans: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isAIModalVisible, setIsAIModalVisible] = useState(false);
  const [editingPlan, setEditingPlan] = useState<any>(null);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [form] = Form.useForm();
  const [aiForm] = Form.useForm();

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleDelete = (plan: any) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除训练计划 "${plan.name}" 吗？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('训练计划删除成功');
      },
    });
  };

  const handleEdit = (plan: any) => {
    setEditingPlan(plan);
    form.setFieldsValue(plan);
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingPlan(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingPlan) {
        message.success('训练计划更新成功');
      } else {
        message.success('训练计划创建成功');
      }
      setIsModalVisible(false);
    });
  };

  const handleAIGenerate = () => {
    aiForm.validateFields().then(values => {
      setAiGenerating(true);
      setTimeout(() => {
        setAiGenerating(false);
        message.success('AI训练计划生成成功！');
        setIsAIModalVisible(false);
      }, 2000);
    });
  };

  const filteredPlans = mockWorkoutPlans.filter(plan => 
    plan.name.toLowerCase().includes(searchText.toLowerCase()) ||
    plan.description.toLowerCase().includes(searchText.toLowerCase())
  );

  const columns = [
    {
      title: '训练计划',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div className="flex items-center gap-3">
          <img src={record.image} alt={name} className="w-16 h-16 rounded-lg object-cover" />
          <div>
            <div className="font-medium text-base">{name}</div>
            <div className="text-xs text-gray-400 line-clamp-1">{record.description}</div>
          </div>
        </div>
      ),
    },
    {
      title: '时长/消耗',
      key: 'duration',
      render: (_: any, record: any) => (
        <div>
          <div className="flex items-center gap-1">
            <ClockCircleOutlined className="text-blue-500" />
            <span>{record.duration}分钟</span>
          </div>
          <div className="flex items-center gap-1 text-orange-500 mt-1">
            <FireOutlined />
            <span>{record.calories}千卡</span>
          </div>
        </div>
      ),
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (difficulty: string) => {
        const difficultyMap: Record<string, { color: string; text: string }> = {
          beginner: { color: 'success', text: '初级' },
          intermediate: { color: 'warning', text: '中级' },
          advanced: { color: 'error', text: '高级' },
        };
        const { color, text } = difficultyMap[difficulty];
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '类型',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => {
        const categoryMap: Record<string, string> = {
          fat_loss: '减脂',
          strength: '力量',
          hiit: 'HIIT',
          yoga: '瑜伽',
          cardio: '有氧',
        };
        return <Tag color="blue">{categoryMap[category] || category}</Tag>;
      },
    },
    {
      title: '动作数',
      dataIndex: 'exercises',
      key: 'exercises',
      render: (exercises: number) => (
        <span className="flex items-center gap-1">
          <ThunderboltOutlined className="text-yellow-500" />
          {exercises}个动作
        </span>
      ),
    },
    {
      title: '状态',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'success' : 'default'}>
          {isActive ? '已上架' : '已下架'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button 
            type="text" 
            icon={<PlayCircleOutlined />} 
            onClick={() => message.info('预览功能开发中')}
          />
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

  return (
    <div>
      {/* 页面标题 */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'rgba(0,0,0,0.88)' }}>训练计划</h1>
          <p className="text-sm text-gray-400 mt-1">管理和创建训练计划</p>
        </div>
        <Space>
          <Button 
            icon={<RobotOutlined />}
            onClick={() => setIsAIModalVisible(true)}
            style={{ backgroundColor: THEME.aiAccent, borderColor: THEME.aiAccent, color: '#000' }}
          >
            AI生成计划
          </Button>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAdd}
            style={{ backgroundColor: THEME.primary, borderColor: THEME.primary }}
          >
            创建计划
          </Button>
        </Space>
      </div>

      {/* 搜索栏 */}
      <Card className="mb-4">
        <div className="flex gap-4">
          <Search
            placeholder="搜索训练计划"
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={handleSearch}
            style={{ width: 400 }}
          />
          <Select defaultValue="all" style={{ width: 120 }} size="large">
            <Option value="all">全部难度</Option>
            <Option value="beginner">初级</Option>
            <Option value="intermediate">中级</Option>
            <Option value="advanced">高级</Option>
          </Select>
          <Select defaultValue="all" style={{ width: 120 }} size="large">
            <Option value="all">全部类型</Option>
            <Option value="fat_loss">减脂</Option>
            <Option value="strength">力量</Option>
            <Option value="hiit">HIIT</Option>
            <Option value="yoga">瑜伽</Option>
          </Select>
        </div>
      </Card>

      {/* 训练计划表格 */}
      <Card>
        <Table
          dataSource={filteredPlans}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            total: filteredPlans.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      {/* 创建/编辑弹窗 */}
      <Modal
        title={editingPlan ? '编辑训练计划' : '创建训练计划'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={700}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item
            name="name"
            label="计划名称"
            rules={[{ required: true, message: '请输入计划名称' }]}
          >
            <Input placeholder="请输入计划名称" />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="计划描述"
          >
            <TextArea rows={3} placeholder="请输入计划描述" />
          </Form.Item>
          
          <div className="grid grid-cols-3 gap-4">
            <Form.Item
              name="duration"
              label="时长(分钟)"
              rules={[{ required: true, message: '请输入时长' }]}
            >
              <InputNumber min={5} max={180} style={{ width: '100%' }} placeholder="时长" />
            </Form.Item>
            <Form.Item
              name="calories"
              label="消耗热量(千卡)"
            >
              <InputNumber min={50} max={1000} style={{ width: '100%' }} placeholder="热量" />
            </Form.Item>
            <Form.Item
              name="exercises"
              label="动作数量"
            >
              <InputNumber min={1} max={50} style={{ width: '100%' }} placeholder="动作数" />
            </Form.Item>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Form.Item
              name="difficulty"
              label="难度"
              rules={[{ required: true, message: '请选择难度' }]}
            >
              <Select placeholder="请选择难度">
                <Option value="beginner">初级</Option>
                <Option value="intermediate">中级</Option>
                <Option value="advanced">高级</Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="category"
              label="类型"
              rules={[{ required: true, message: '请选择类型' }]}
            >
              <Select placeholder="请选择类型">
                <Option value="fat_loss">减脂</Option>
                <Option value="strength">力量</Option>
                <Option value="hiit">HIIT</Option>
                <Option value="yoga">瑜伽</Option>
                <Option value="cardio">有氧</Option>
              </Select>
            </Form.Item>
          </div>
          
          <Form.Item
            name="isActive"
            label="状态"
          >
            <Select placeholder="请选择状态">
              <Option value={true}>已上架</Option>
              <Option value={false}>已下架</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* AI生成弹窗 */}
      <Modal
        title="AI生成训练计划"
        open={isAIModalVisible}
        onOk={handleAIGenerate}
        onCancel={() => setIsAIModalVisible(false)}
        confirmLoading={aiGenerating}
        okText={aiGenerating ? '生成中...' : '生成计划'}
      >
        <Form form={aiForm} layout="vertical" className="mt-4">
          <Form.Item
            name="goal"
            label="训练目标"
            rules={[{ required: true, message: '请选择训练目标' }]}
          >
            <Select placeholder="请选择训练目标">
              <Option value="fat_loss">减脂塑形</Option>
              <Option value="muscle">增肌力量</Option>
              <Option value="endurance">提升耐力</Option>
              <Option value="flexibility">柔韧放松</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="level"
            label="难度等级"
            rules={[{ required: true, message: '请选择难度等级' }]}
          >
            <Select placeholder="请选择难度等级">
              <Option value="beginner">初级</Option>
              <Option value="intermediate">中级</Option>
              <Option value="advanced">高级</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="duration"
            label="计划时长(分钟)"
            rules={[{ required: true, message: '请输入计划时长' }]}
          >
            <InputNumber min={10} max={120} style={{ width: '100%' }} placeholder="建议30-60分钟" />
          </Form.Item>
          
          <Form.Item
            name="focus"
            label="重点部位"
          >
            <Select mode="multiple" placeholder="请选择重点训练部位">
              <Option value="full">全身</Option>
              <Option value="upper">上肢</Option>
              <Option value="lower">下肢</Option>
              <Option value="core">核心</Option>
              <Option value="chest">胸部</Option>
              <Option value="back">背部</Option>
            </Select>
          </Form.Item>
          
          <div className="bg-blue-50 p-4 rounded-lg mt-4">
            <p className="text-sm text-blue-600">
              <RobotOutlined className="mr-2" />
              AI将根据您的选择自动生成个性化训练计划，包含热身、主训练和拉伸环节。
            </p>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default WorkoutPlans;
