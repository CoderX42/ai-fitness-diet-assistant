import React, { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Modal, Form, Input, Select, InputNumber, Upload, Card, Row, Col, message, Spin, Divider, List, Popconfirm } from 'antd';
import { PlusOutlined, UploadOutlined, RobotOutlined, DeleteOutlined, EditOutlined, EyeOutlined, ReloadOutlined } from '@ant-design/icons';
import { api } from '../services/api';

const { TextArea } = Input;
const { Option } = Select;

interface Recipe {
  _id: string;
  name: string;
  description: string;
  category: string;
  difficulty: string;
  prepTime: number;
  cookTime: number;
  servings: number;
  nutrition: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  ingredients: Array<{
    name: string;
    amount: number;
    unit: string;
  }>;
  steps: Array<{
    stepNumber: number;
    description: string;
  }>;
  isSystem: boolean;
}

const Recipes: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [aiModalVisible, setAiModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [editingRecipe, setEditingRecipe] = useState<Recipe | null>(null);
  const [viewingRecipe, setViewingRecipe] = useState<Recipe | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [form] = Form.useForm();
  const [aiForm] = Form.useForm();

  const categoryMap: Record<string, string> = {
    'breakfast': '早餐',
    'lunch': '午餐',
    'dinner': '晚餐',
    'snack': '加餐',
    'pre_workout': '训练前',
    'post_workout': '训练后',
  };

  const difficultyMap: Record<string, { color: string; label: string }> = {
    'easy': { color: 'green', label: '简单' },
    'medium': { color: 'orange', label: '中等' },
    'hard': { color: 'red', label: '困难' },
  };

  useEffect(() => {
    fetchRecipes();
  }, []);

  const fetchRecipes = async () => {
    setLoading(true);
    try {
      const response = await api.get('/recipes');
      setRecipes(response.data.data || []);
    } catch (error) {
      message.error('获取食谱列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingRecipe(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: Recipe) => {
    setEditingRecipe(record);
    form.setFieldsValue({
      ...record,
      ingredients: record.ingredients?.map((ing, index) => ({ ...ing, key: index })),
      steps: record.steps?.map((step, index) => ({ ...step, key: index })),
    });
    setModalVisible(true);
  };

  const handleView = (record: Recipe) => {
    setViewingRecipe(record);
    setViewModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/recipes/${id}`);
      message.success('删除成功');
      fetchRecipes();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingRecipe) {
        await api.put(`/recipes/${editingRecipe._id}`, values);
        message.success('更新成功');
      } else {
        await api.post('/recipes', values);
        message.success('添加成功');
      }
      setModalVisible(false);
      fetchRecipes();
    } catch (error) {
      message.error('操作失败');
    }
  };

  // AI生成食谱
  const handleAIGenerate = async (values: any) => {
    setAiGenerating(true);
    try {
      const response = await api.post('/ai/generate-recipe', values);
      setAiResult(response.data.data);
      message.success('食谱生成成功');
    } catch (error) {
      message.error('生成失败，请重试');
    } finally {
      setAiGenerating(false);
    }
  };

  // 保存AI生成的食谱
  const handleSaveAIRecipe = async () => {
    if (!aiResult) return;
    
    try {
      await api.post('/recipes', {
        ...aiResult.recipe,
        isSystem: true,
        isAIGenerated: true,
      });
      message.success('食谱保存成功');
      setAiModalVisible(false);
      setAiResult(null);
      aiForm.resetFields();
      fetchRecipes();
    } catch (error) {
      message.error('保存失败');
    }
  };

  const columns = [
    {
      title: '食谱名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: Recipe) => (
        <Space>
          <span>{text}</span>
          {record.isSystem && <Tag color="blue">系统</Tag>}
        </Space>
      ),
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => categoryMap[category] || category,
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (difficulty: string) => {
        const { color, label } = difficultyMap[difficulty] || { color: 'default', label: difficulty };
        return <Tag color={color}>{label}</Tag>;
      },
    },
    {
      title: '热量',
      dataIndex: 'nutrition',
      key: 'calories',
      render: (nutrition: any) => `${nutrition?.calories || 0} kcal`,
    },
    {
      title: '蛋白质',
      dataIndex: 'nutrition',
      key: 'protein',
      render: (nutrition: any) => `${nutrition?.protein || 0}g`,
    },
    {
      title: '准备/烹饪',
      key: 'time',
      render: (_: any, record: Recipe) => `${record.prepTime}/${record.cookTime}分钟`,
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: Recipe) => (
        <Space>
          <Button type="text" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除此食谱？"
            onConfirm={() => handleDelete(record._id)}
            okText="确定"
            cancelText="取消"
          >
            <Button type="text" danger icon={<DeleteOutlined />}>
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">食谱管理</h1>
        <Space>
          <Button type="primary" icon={<RobotOutlined />} onClick={() => setAiModalVisible(true)}>
            AI生成食谱
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            添加食谱
          </Button>
        </Space>
      </div>

      <Card>
        <Table
          columns={columns}
          dataSource={recipes}
          rowKey="_id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* 添加/编辑食谱模态框 */}
      <Modal
        title={editingRecipe ? '编辑食谱' : '添加食谱'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => form.submit()}
        width={900}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="食谱名称" name="name" rules={[{ required: true }]}>
                <Input />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="分类" name="category" rules={[{ required: true }]}>
                <Select>
                  <Option value="breakfast">早餐</Option>
                  <Option value="lunch">午餐</Option>
                  <Option value="dinner">晚餐</Option>
                  <Option value="snack">加餐</Option>
                  <Option value="pre_workout">训练前</Option>
                  <Option value="post_workout">训练后</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="描述" name="description">
            <TextArea rows={2} />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="难度" name="difficulty" rules={[{ required: true }]}>
                <Select>
                  <Option value="easy">简单</Option>
                  <Option value="medium">中等</Option>
                  <Option value="hard">困难</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="准备时间(分钟)" name="prepTime" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="烹饪时间(分钟)" name="cookTime" rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={6}>
              <Form.Item label="热量(kcal)" name={['nutrition', 'calories']} rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="蛋白质(g)" name={['nutrition', 'protein']} rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="碳水(g)" name={['nutrition', 'carbs']} rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={6}>
              <Form.Item label="脂肪(g)" name={['nutrition', 'fat']} rules={[{ required: true }]}>
                <InputNumber min={0} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Divider>食材</Divider>
          <Form.List name="ingredients">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Row key={key} gutter={8} style={{ marginBottom: 8 }}>
                    <Col span={10}>
                      <Form.Item {...restField} name={[name, 'name']} rules={[{ required: true }]}>
                        <Input placeholder="食材名称" />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item {...restField} name={[name, 'amount']} rules={[{ required: true }]}>
                        <InputNumber placeholder="数量" style={{ width: '100%' }} />
                      </Form.Item>
                    </Col>
                    <Col span={6}>
                      <Form.Item {...restField} name={[name, 'unit']} rules={[{ required: true }]}>
                        <Input placeholder="单位" />
                      </Form.Item>
                    </Col>
                    <Col span={2}>
                      <Button type="text" danger onClick={() => remove(name)}>
                        删除
                      </Button>
                    </Col>
                  </Row>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  添加食材
                </Button>
              </>
            )}
          </Form.List>

          <Divider>步骤</Divider>
          <Form.List name="steps">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Row key={key} gutter={8} style={{ marginBottom: 8 }}>
                    <Col span={4}>
                      <Form.Item {...restField} name={[name, 'stepNumber']}>
                        <InputNumber disabled style={{ width: '100%' }} placeholder={`步骤${name + 1}`} />
                      </Form.Item>
                    </Col>
                    <Col span={18}>
                      <Form.Item {...restField} name={[name, 'description']} rules={[{ required: true }]}>
                        <TextArea placeholder="步骤描述" rows={2} />
                      </Form.Item>
                    </Col>
                    <Col span={2}>
                      <Button type="text" danger onClick={() => remove(name)}>
                        删除
                      </Button>
                    </Col>
                  </Row>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  添加步骤
                </Button>
              </>
            )}
          </Form.List>
        </Form>
      </Modal>

      {/* AI生成食谱模态框 */}
      <Modal
        title="AI生成食谱"
        open={aiModalVisible}
        onCancel={() => { setAiModalVisible(false); setAiResult(null); }}
        width={800}
        footer={null}
        destroyOnClose
      >
        <Spin spinning={aiGenerating} tip="AI正在生成食谱...">
          {!aiResult ? (
            <Form form={aiForm} layout="vertical" onFinish={handleAIGenerate}>
              <Form.Item
                label="食谱主题"
                name="theme"
                rules={[{ required: true, message: '请输入食谱主题' }]}
                help="例如：高蛋白早餐、低脂晚餐、增肌餐等"
              >
                <Input placeholder="请输入食谱主题" />
              </Form.Form.Item>

              <Form.Item
                label="主要食材"
                name="ingredients"
                help="输入主要食材，用逗号分隔"
              >
                <TextArea placeholder="例如：鸡胸肉, 西兰花, 糙米" rows={2} />
              </Form.Item>

              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="目标热量(kcal)" name="targetCalories" initialValue={400}>
                    <InputNumber min={100} max={2000} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="难度" name="difficulty" initialValue="easy">
                    <Select>
                      <Option value="easy">简单</Option>
                      <Option value="medium">中等</Option>
                      <Option value="hard">困难</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="饮食偏好" name="dietaryPreferences">
                <Select mode="multiple" placeholder="选择饮食偏好">
                  <Option value="high_protein">高蛋白</Option>
                  <Option value="low_carb">低碳水</Option>
                  <Option value="low_fat">低脂</Option>
                  <Option value="vegetarian">素食</Option>
                  <Option value="keto">生酮</Option>
                </Select>
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" icon={<RobotOutlined />} block size="large">
                  开始生成
                </Button>
              </Form.Item>
            </Form>
          ) : (
            <div>
              <Card title={aiResult.recipe.name} style={{ marginBottom: 16 }}>
                <p><strong>描述：</strong>{aiResult.recipe.description}</p>
                <Row gutter={16} style={{ marginTop: 16 }}>
                  <Col span={6}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 20, fontWeight: 'bold', color: '#1890ff' }}>
                        {aiResult.recipe.nutrition.calories}
                      </div>
                      <div style={{ fontSize: 12, color: '#999' }}>千卡</div>
                    </div>
                  </Col>
                  <Col span={6}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 20, fontWeight: 'bold', color: '#52c41a' }}>
                        {aiResult.recipe.nutrition.protein}g
                      </div>
                      <div style={{ fontSize: 12, color: '#999' }}>蛋白质</div>
                    </div>
                  </Col>
                  <Col span={6}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 20, fontWeight: 'bold', color: '#faad14' }}>
                        {aiResult.recipe.nutrition.carbs}g
                      </div>
                      <div style={{ fontSize: 12, color: '#999' }}>碳水</div>
                    </div>
                  </Col>
                  <Col span={6}>
                    <div style={{ textAlign: 'center' }}>
                      <div style={{ fontSize: 20, fontWeight: 'bold', color: '#f5222d' }}>
                        {aiResult.recipe.nutrition.fat}g
                      </div>
                      <div style={{ fontSize: 12, color: '#999' }}>脂肪</div>
                    </div>
                  </Col>
                </Row>

                <Divider>食材</Divider>
                <List
                  size="small"
                  dataSource={aiResult.recipe.ingredients}
                  renderItem={(item: any) => (
                    <List.Item>
                      {item.name} - {item.amount}{item.unit}
                    </List.Item>
                  )}
                />

                <Divider>步骤</Divider>
                <List
                  size="small"
                  dataSource={aiResult.recipe.steps}
                  renderItem={(item: any) => (
                    <List.Item>
                      <strong>步骤 {item.stepNumber}:</strong> {item.description}
                    </List.Item>
                  )}
                />
              </Card>

              <Space style={{ width: '100%', justifyContent: 'center' }}>
                <Button onClick={() => setAiResult(null)} icon={<ReloadOutlined />}>
                  重新生成
                </Button>
                <Button type="primary" onClick={handleSaveAIRecipe} icon={<PlusOutlined />}>
                  保存食谱
                </Button>
              </Space>
            </div>
          )}
        </Spin>
      </Modal>

      {/* 查看食谱详情模态框 */}
      <Modal
        title="食谱详情"
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        width={700}
      >
        {viewingRecipe && (
          <div>
            <h2>{viewingRecipe.name}</h2>
            <p style={{ color: '#666' }}>{viewingRecipe.description}</p>
            
            <Row gutter={16} style={{ marginTop: 16, marginBottom: 16 }}>
              <Col span={6}>
                <Tag color="blue">{categoryMap[viewingRecipe.category]}</Tag>
              </Col>
              <Col span={6}>
                <Tag color={difficultyMap[viewingRecipe.difficulty]?.color}>
                  {difficultyMap[viewingRecipe.difficulty]?.label}
                </Tag>
              </Col>
              <Col span={6}>
                准备: {viewingRecipe.prepTime}分钟
              </Col>
              <Col span={6}>
                烹饪: {viewingRecipe.cookTime}分钟
              </Col>
            </Row>

            <Row gutter={16} style={{ marginBottom: 16 }}>
              <Col span={6}>
                <Card size="small">
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 'bold' }}>{viewingRecipe.nutrition?.calories}</div>
                    <div style={{ fontSize: 12, color: '#999' }}>千卡</div>
                  </div>
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small">
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 'bold' }}>{viewingRecipe.nutrition?.protein}g</div>
                    <div style={{ fontSize: 12, color: '#999' }}>蛋白质</div>
                  </div>
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small">
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 'bold' }}>{viewingRecipe.nutrition?.carbs}g</div>
                    <div style={{ fontSize: 12, color: '#999' }}>碳水</div>
                  </div>
                </Card>
              </Col>
              <Col span={6}>
                <Card size="small">
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 18, fontWeight: 'bold' }}>{viewingRecipe.nutrition?.fat}g</div>
                    <div style={{ fontSize: 12, color: '#999' }}>脂肪</div>
                  </div>
                </Card>
              </Col>
            </Row>

            <Divider>食材清单</Divider>
            <List
              bordered
              dataSource={viewingRecipe.ingredients}
              renderItem={(item: any) => (
                <List.Item>
                  {item.name} - {item.amount} {item.unit}
                </List.Item>
              )}
            />

            <Divider>制作步骤</Divider>
            <List
              bordered
              dataSource={viewingRecipe.steps}
              renderItem={(item: any) => (
                <List.Item>
                  <strong>步骤 {item.stepNumber}:</strong> {item.description}
                </List.Item>
              )}
            />
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Recipes;
