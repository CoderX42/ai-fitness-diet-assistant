import React, { useState } from 'react';
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  SearchOutlined,
  FireOutlined,
  ClockCircleOutlined,
  HeartOutlined,
  RobotOutlined,
  EyeOutlined
} from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Space, Modal, Form, Select, InputNumber, message, Upload } from 'antd';

const { Search } = Input;
const { Option } = Select;
const { TextArea } = Input;

// 克莱因蓝主题色
const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
  aiAccent: '#D8FF00',
};

// 模拟食谱数据
const mockRecipes = [
  {
    id: '1',
    name: '鸡胸肉沙拉',
    description: '低脂高蛋白的健康沙拉，适合减脂期食用',
    calories: 350,
    protein: 45,
    carbs: 15,
    fat: 12,
    time: 15,
    difficulty: 'easy',
    mealType: 'lunch',
    tags: ['低脂', '高蛋白', '减脂'],
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400',
    isActive: true,
    favorites: 1280,
    views: 8500,
    author: '系统',
  },
  {
    id: '2',
    name: '牛油果吐司',
    description: '营养丰富的早餐选择，富含健康脂肪',
    calories: 420,
    protein: 18,
    carbs: 45,
    fat: 22,
    time: 10,
    difficulty: 'easy',
    mealType: 'breakfast',
    tags: ['健康脂肪', '早餐', '快手'],
    image: 'https://images.unsplash.com/photo-1588137372308-15f75323ca8d?w=400',
    isActive: true,
    favorites: 950,
    views: 6200,
    author: '李营养师',
  },
  {
    id: '3',
    name: '三文鱼配蔬菜',
    description: '富含Omega-3的高蛋白晚餐',
    calories: 520,
    protein: 42,
    carbs: 25,
    fat: 28,
    time: 25,
    difficulty: 'medium',
    mealType: 'dinner',
    tags: ['高蛋白', 'Omega-3', '晚餐'],
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
    isActive: true,
    favorites: 1580,
    views: 9800,
    author: '王厨师',
  },
  {
    id: '4',
    name: '藜麦蔬菜碗',
    description: '素食者的完美选择，营养均衡',
    calories: 380,
    protein: 15,
    carbs: 55,
    fat: 12,
    time: 20,
    difficulty: 'easy',
    mealType: 'lunch',
    tags: ['素食', '高纤维', '健康'],
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
    isActive: true,
    favorites: 720,
    views: 4500,
    author: '张营养师',
  },
  {
    id: '5',
    name: '牛肉西兰花',
    description: '经典增肌餐，高蛋白高铁',
    calories: 480,
    protein: 48,
    carbs: 20,
    fat: 22,
    time: 30,
    difficulty: 'medium',
    mealType: 'dinner',
    tags: ['增肌', '高蛋白', '补铁'],
    image: 'https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=400',
    isActive: false,
    favorites: 1100,
    views: 7200,
    author: '刘厨师',
  },
];

const Recipes: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState('');
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isAIModalVisible, setIsAIModalVisible] = useState(false);
  const [isDetailModalVisible, setIsDetailModalVisible] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [editingRecipe, setEditingRecipe] = useState<any>(null);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [form] = Form.useForm();
  const [aiForm] = Form.useForm();

  const handleSearch = (value: string) => {
    setSearchText(value);
  };

  const handleDelete = (recipe: any) => {
    Modal.confirm({
      title: '确认删除',
      content: `确定要删除食谱 "${recipe.name}" 吗？`,
      okText: '删除',
      okType: 'danger',
      cancelText: '取消',
      onOk() {
        message.success('食谱删除成功');
      },
    });
  };

  const handleEdit = (recipe: any) => {
    setEditingRecipe(recipe);
    form.setFieldsValue(recipe);
    setIsModalVisible(true);
  };

  const handleView = (recipe: any) => {
    setSelectedRecipe(recipe);
    setIsDetailModalVisible(true);
  };

  const handleAdd = () => {
    setEditingRecipe(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(values => {
      if (editingRecipe) {
        message.success('食谱更新成功');
      } else {
        message.success('食谱创建成功');
      }
      setIsModalVisible(false);
    });
  };

  const handleAIGenerate = () => {
    aiForm.validateFields().then(values => {
      setAiGenerating(true);
      setTimeout(() => {
        setAiGenerating(false);
        message.success('AI食谱生成成功！');
        setIsAIModalVisible(false);
      }, 2000);
    });
  };

  const filteredRecipes = mockRecipes.filter(recipe => 
    recipe.name.toLowerCase().includes(searchText.toLowerCase()) ||
    recipe.description.toLowerCase().includes(searchText.toLowerCase()) ||
    recipe.tags.some(tag => tag.toLowerCase().includes(searchText.toLowerCase()))
  );

  const columns = [
    {
      title: '食谱',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div className="flex items-center gap-3">
          <img src={record.image} alt={name} className="w-16 h-16 rounded-lg object-cover" />
          <div>
            <div className="font-medium text-base">{name}</div>
            <div className="text-xs text-gray-400 line-clamp-1">{record.description}</div>
            <div className="flex gap-1 mt-1">
              {record.tags.slice(0, 2).map((tag: string) => (
                <Tag key={tag} size="small">{tag}</Tag>
              ))}
            </div>
          </div>
        </div>
      ),
    },
    {
      title: '营养信息',
      key: 'nutrition',
      render: (_: any, record: any) => (
        <div className="text-sm">
          <div className="flex items-center gap-1">
            <FireOutlined className="text-orange-500" />
            <span>{record.calories}千卡</span>
          </div>
          <div className="text-gray-400 mt-1">
            蛋白质{record.protein}g · 碳水{record.carbs}g · 脂肪{record.fat}g
          </div>
        </div>
      ),
    },
    {
      title: '制作时间',
      key: 'time',
      render: (_: any, record: any) => (
        <div className="flex items-center gap-1">
          <ClockCircleOutlined className="text-blue-500" />
          <span>{record.time}分钟</span>
        </div>
      ),
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (difficulty: string) => {
        const difficultyMap: Record<string, { color: string; text: string }> = {
          easy: { color: 'success', text: '简单' },
          medium: { color: 'warning', text: '中等' },
          hard: { color: 'error', text: '困难' },
        };
        const { color, text } = difficultyMap[difficulty];
        return <Tag color={color}>{text}</Tag>;
      },
    },
    {
      title: '数据',
      key: 'stats',
      render: (_: any, record: any) => (
        <div className="text-sm">
          <div className="flex items-center gap-1">
            <EyeOutlined className="text-gray-400" />
            <span>{record.views}</span>
          </div>
          <div className="flex items-center gap-1 text-gray-400 mt-1">
            <HeartOutlined />
            <span>{record.favorites}</span>
          </div>
        </div>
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
            icon={<EyeOutlined />} 
            onClick={() => handleView(record)}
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
          <h1 className="text-2xl font-bold" style={{ color: 'rgba(0,0,0,0.88)' }}>食谱管理</h1>
          <p className="text-sm text-gray-400 mt-1">管理和创建健康食谱</p>
        </div>
        <Space>
          <Button 
            icon={<RobotOutlined />}
            onClick={() => setIsAIModalVisible(true)}
            style={{ backgroundColor: THEME.aiAccent, borderColor: THEME.aiAccent, color: '#000' }}
          >
            AI生成食谱
          </Button>
          <Button 
            type="primary" 
            icon={<PlusOutlined />}
            onClick={handleAdd}
            style={{ backgroundColor: THEME.primary, borderColor: THEME.primary }}
          >
            创建食谱
          </Button>
        </Space>
      </div>

      {/* 搜索栏 */}
      <Card className="mb-4">
        <div className="flex gap-4">
          <Search
            placeholder="搜索食谱名称、描述或标签"
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            onSearch={handleSearch}
            style={{ width: 400 }}
          />
          <Select defaultValue="all" style={{ width: 120 }} size="large">
            <Option value="all">全部难度</Option>
            <Option value="easy">简单</Option>
            <Option value="medium">中等</Option>
            <Option value="hard">困难</Option>
          </Select>
          <Select defaultValue="all" style={{ width: 120 }} size="large">
            <Option value="all">全部餐别</Option>
            <Option value="breakfast">早餐</Option>
            <Option value="lunch">午餐</Option>
            <Option value="dinner">晚餐</Option>
            <Option value="snack">加餐</Option>
          </Select>
        </div>
      </Card>

      {/* 食谱表格 */}
      <Card>
        <Table
          dataSource={filteredRecipes}
          columns={columns}
          rowKey="id"
          loading={loading}
          pagination={{
            total: filteredRecipes.length,
            pageSize: 10,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
          }}
        />
      </Card>

      {/* 创建/编辑弹窗 */}
      <Modal
        title={editingRecipe ? '编辑食谱' : '创建食谱'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={700}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item
            name="name"
            label="食谱名称"
            rules={[{ required: true, message: '请输入食谱名称' }]}
          >
            <Input placeholder="请输入食谱名称" />
          </Form.Item>
          
          <Form.Item
            name="description"
            label="食谱描述"
          >
            <TextArea rows={2} placeholder="请输入食谱描述" />
          </Form.Item>
          
          <div className="grid grid-cols-4 gap-4">
            <Form.Item
              name="calories"
              label="热量(千卡)"
            >
              <InputNumber min={50} max={2000} style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              name="protein"
              label="蛋白质(g)"
            >
              <InputNumber min={0} max={200} style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              name="carbs"
              label="碳水(g)"
            >
              <InputNumber min={0} max={300} style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              name="fat"
              label="脂肪(g)"
            >
              <InputNumber min={0} max={200} style={{ width: '100%' }} />
            </Form.Item>
          </div>
          
          <div className="grid grid-cols-3 gap-4">
            <Form.Item
              name="time"
              label="制作时间(分钟)"
            >
              <InputNumber min={5} max={180} style={{ width: '100%' }} />
            </Form.Item>
            <Form.Item
              name="difficulty"
              label="难度"
            >
              <Select placeholder="难度">
                <Option value="easy">简单</Option>
                <Option value="medium">中等</Option>
                <Option value="hard">困难</Option>
              </Select>
            </Form.Item>
            <Form.Item
              name="mealType"
              label="餐别"
            >
              <Select placeholder="餐别">
                <Option value="breakfast">早餐</Option>
                <Option value="lunch">午餐</Option>
                <Option value="dinner">晚餐</Option>
                <Option value="snack">加餐</Option>
              </Select>
            </Form.Item>
          </div>
          
          <Form.Item
            name="tags"
            label="标签"
          >
            <Select mode="tags" placeholder="输入标签后回车">
              <Option value="低脂">低脂</Option>
              <Option value="高蛋白">高蛋白</Option>
              <Option value="减脂">减脂</Option>
              <Option value="增肌">增肌</Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>

      {/* AI生成弹窗 */}
      <Modal
        title="AI生成食谱"
        open={isAIModalVisible}
        onOk={handleAIGenerate}
        onCancel={() => setIsAIModalVisible(false)}
        confirmLoading={aiGenerating}
        okText={aiGenerating ? '生成中...' : '生成食谱'}
      >
        <Form form={aiForm} layout="vertical" className="mt-4">
          <Form.Item
            name="type"
            label="食谱类型"
            rules={[{ required: true, message: '请选择食谱类型' }]}
          >
            <Select placeholder="请选择食谱类型">
              <Option value="breakfast">早餐</Option>
              <Option value="lunch">午餐</Option>
              <Option value="dinner">晚餐</Option>
              <Option value="snack">加餐</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="calories"
            label="目标热量(千卡)"
            rules={[{ required: true, message: '请输入目标热量' }]}
          >
            <InputNumber min={100} max={1000} style={{ width: '100%' }} placeholder="建议300-600千卡" />
          </Form.Item>
          
          <Form.Item
            name="preferences"
            label="饮食偏好"
          >
            <Select mode="multiple" placeholder="请选择饮食偏好">
              <Option value="high_protein">高蛋白</Option>
              <Option value="low_carb">低碳水</Option>
              <Option value="low_fat">低脂</Option>
              <Option value="vegetarian">素食</Option>
              <Option value="quick">快手</Option>
            </Select>
          </Form.Item>
          
          <Form.Item
            name="restrictions"
            label="饮食限制"
          >
            <Select mode="multiple" placeholder="请选择饮食限制">
              <Option value="no_gluten">无麸质</Option>
              <Option value="no_dairy">无乳制品</Option>
              <Option value="no_nuts">无坚果</Option>
              <Option value="no_shellfish">无海鲜</Option>
            </Select>
          </Form.Item>
          
          <div className="bg-blue-50 p-4 rounded-lg mt-4">
            <p className="text-sm text-blue-600">
              <RobotOutlined className="mr-2" />
              AI将根据您的选择自动生成营养均衡的食谱，包含详细的制作步骤和营养分析。
            </p>
          </div>
        </Form>
      </Modal>

      {/* 详情弹窗 */}
      <Modal
        title="食谱详情"
        open={isDetailModalVisible}
        onCancel={() => setIsDetailModalVisible(false)}
        footer={null}
        width={600}
      >
        {selectedRecipe && (
          <div className="mt-4">
            <img src={selectedRecipe.image} alt={selectedRecipe.name} className="w-full h-48 object-cover rounded-xl mb-4" />
            <h2 className="text-xl font-bold mb-2">{selectedRecipe.name}</h2>
            <p className="text-gray-500 mb-4">{selectedRecipe.description}</p>
            
            <div className="grid grid-cols-4 gap-4 mb-4">
              <div className="bg-orange-50 p-3 rounded-lg text-center">
                <p className="text-lg font-bold text-orange-500">{selectedRecipe.calories}</p>
                <p className="text-xs text-gray-500">千卡</p>
              </div>
              <div className="bg-green-50 p-3 rounded-lg text-center">
                <p className="text-lg font-bold text-green-500">{selectedRecipe.protein}g</p>
                <p className="text-xs text-gray-500">蛋白质</p>
              </div>
              <div className="bg-yellow-50 p-3 rounded-lg text-center">
                <p className="text-lg font-bold text-yellow-500">{selectedRecipe.carbs}g</p>
                <p className="text-xs text-gray-500">碳水</p>
              </div>
              <div className="bg-red-50 p-3 rounded-lg text-center">
                <p className="text-lg font-bold text-red-500">{selectedRecipe.fat}g</p>
                <p className="text-xs text-gray-500">脂肪</p>
              </div>
            </div>
            
            <div className="flex gap-2 mb-4">
              {selectedRecipe.tags.map((tag: string) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </div>
            
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span><ClockCircleOutlined /> {selectedRecipe.time}分钟</span>
              <span><EyeOutlined /> {selectedRecipe.views}次浏览</span>
              <span><HeartOutlined /> {selectedRecipe.favorites}次收藏</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Recipes;
