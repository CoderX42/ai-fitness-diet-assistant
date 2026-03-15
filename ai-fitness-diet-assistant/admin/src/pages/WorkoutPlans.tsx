import React, { useState, useEffect } from 'react';
import { Table, Button, Tag, Space, Modal, Form, Input, Select, InputNumber, Card, Row, Col, message, Spin, Divider, List, Popconfirm, Tabs, Timeline, Descriptions } from 'antd';
import { PlusOutlined, RobotOutlined, DeleteOutlined, EditOutlined, EyeOutlined, ReloadOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { api } from '../services/api';

const { TextArea } = Input;
const { Option } = Select;
const { TabPane } = Tabs;

interface WorkoutPlan {
  _id: string;
  name: string;
  description: string;
  goal: string;
  difficulty: string;
  durationWeeks: number;
  daysPerWeek: number;
  isActive: boolean;
  isSystem: boolean;
  isAIGenerated: boolean;
  schedule: Array<{
    dayOfWeek: number;
    name: string;
    exercises: Array<{
      exerciseId: string;
      name: string;
      sets: number;
      reps?: number;
      duration?: number;
      restSeconds: number;
      notes?: string;
    }>;
    restDay: boolean;
  }>;
  tips: string[];
}

const WorkoutPlans: React.FC = () => {
  const [modalVisible, setModalVisible] = useState(false);
  const [aiModalVisible, setAiModalVisible] = useState(false);
  const [viewModalVisible, setViewModalVisible] = useState(false);
  const [editingPlan, setEditingPlan] = useState<WorkoutPlan | null>(null);
  const [viewingPlan, setViewingPlan] = useState<WorkoutPlan | null>(null);
  const [plans, setPlans] = useState<WorkoutPlan[]>([]);
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [form] = Form.useForm();
  const [aiForm] = Form.useForm();

  const goalMap: Record<string, string> = {
    'lose_weight': '减脂',
    'gain_muscle': '增肌',
    'maintain': '保持',
    'improve_health': '健康',
  };

  const difficultyMap: Record<string, { color: string; label: string }> = {
    'beginner': { color: 'green', label: '初级' },
    'intermediate': { color: 'orange', label: '中级' },
    'advanced': { color: 'red', label: '高级' },
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const response = await api.get('/workout-plans');
      setPlans(response.data.data || []);
    } catch (error) {
      message.error('获取训练计划列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingPlan(null);
    form.resetFields();
    setModalVisible(true);
  };

  const handleEdit = (record: WorkoutPlan) => {
    setEditingPlan(record);
    form.setFieldsValue(record);
    setModalVisible(true);
  };

  const handleView = (record: WorkoutPlan) => {
    setViewingPlan(record);
    setViewModalVisible(true);
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/workout-plans/${id}`);
      message.success('删除成功');
      fetchPlans();
    } catch (error) {
      message.error('删除失败');
    }
  };

  const handleSubmit = async (values: any) => {
    try {
      if (editingPlan) {
        await api.put(`/workout-plans/${editingPlan._id}`, values);
        message.success('更新成功');
      } else {
        await api.post('/workout-plans', values);
        message.success('创建成功');
      }
      setModalVisible(false);
      fetchPlans();
    } catch (error) {
      message.error('操作失败');
    }
  };

  // AI生成训练计划
  const handleAIGenerate = async (values: any) => {
    setAiGenerating(true);
    try {
      const response = await api.post('/ai/generate-workout-plan', values);
      setAiResult(response.data.data.workoutPlan);
      message.success('训练计划生成成功');
    } catch (error) {
      message.error('生成失败，请重试');
    } finally {
      setAiGenerating(false);
    }
  };

  // 保存AI生成的训练计划
  const handleSaveAIPlan = async () => {
    if (!aiResult) return;
    
    try {
      await api.post('/workout-plans', {
        ...aiResult,
        isSystem: true,
        isAIGenerated: true,
      });
      message.success('训练计划保存成功');
      setAiModalVisible(false);
      setAiResult(null);
      aiForm.resetFields();
      fetchPlans();
    } catch (error) {
      message.error('保存失败');
    }
  };

  const columns = [
    {
      title: '计划名称',
      dataIndex: 'name',
      key: 'name',
      render: (text: string, record: WorkoutPlan) => (
        <Space>
          <span>{text}</span>
          {record.isSystem && <Tag color="blue">系统</Tag>}
          {record.isAIGenerated && <Tag color="purple">AI生成</Tag>}
        </Space>
      ),
    },
    {
      title: '目标',
      dataIndex: 'goal',
      key: 'goal',
      render: (goal: string) => goalMap[goal] || goal,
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
      title: '周期',
      dataIndex: 'durationWeeks',
      key: 'durationWeeks',
      render: (weeks: number) => `${weeks}周`,
    },
    {
      title: '每周天数',
      dataIndex: 'daysPerWeek',
      key: 'daysPerWeek',
      render: (days: number) => `${days}天`,
    },
    {
      title: '状态',
      dataIndex: 'isActive',
      key: 'isActive',
      render: (isActive: boolean) => (
        <Tag color={isActive ? 'success' : 'default'} icon={isActive ? <CheckCircleOutlined /> : null}>
          {isActive ? '进行中' : '未激活'}
        </Tag>
      ),
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: WorkoutPlan) => (
        <Space>
          <Button type="text" icon={<EyeOutlined />} onClick={() => handleView(record)}>
            查看
          </Button>
          <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm
            title="确定删除此训练计划？"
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
        <h1 className="page-title">训练计划管理</h1>
        <Space>
          <Button type="primary" icon={<RobotOutlined />} onClick={() => setAiModalVisible(true)}>
            AI生成计划
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
            创建计划
          </Button>
        </Space>
      </div>

      <Card>
        <Table
          columns={columns}
          dataSource={plans}
          rowKey="_id"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      </Card>

      {/* 创建/编辑训练计划模态框 */}
      <Modal
        title={editingPlan ? '编辑训练计划' : '创建训练计划'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => form.submit()}
        width={900}
        destroyOnClose
      >
        <Form form={form} layout="vertical" onFinish={handleSubmit}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="计划名称" name="name" rules={[{ required: true }]}>
                <Input placeholder="例如：4周全身塑形计划" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="目标" name="goal" rules={[{ required: true }]} initialValue="gain_muscle">
                <Select>
                  <Option value="lose_weight">减脂</Option>
                  <Option value="gain_muscle">增肌</Option>
                  <Option value="maintain">保持</Option>
                  <Option value="improve_health">健康</Option>
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="描述" name="description">
            <TextArea rows={2} placeholder="计划的详细描述" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={8}>
              <Form.Item label="难度" name="difficulty" rules={[{ required: true }]} initialValue="beginner">
                <Select>
                  <Option value="beginner">初级</Option>
                  <Option value="intermediate">中级</Option>
                  <Option value="advanced">高级</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="周期(周)" name="durationWeeks" rules={[{ required: true }]} initialValue={4}>
                <InputNumber min={1} max={52} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item label="每周天数" name="daysPerWeek" rules={[{ required: true }]} initialValue={3}>
                <InputNumber min={1} max={7} style={{ width: '100%' }} />
              </Form.Item>
            </Col>
          </Row>

          <Divider>训练安排</Divider>
          <Form.List name="schedule">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Card key={key} size="small" style={{ marginBottom: 16 }} title={`第 ${name + 1} 天`}>
                    <Row gutter={8}>
                      <Col span={8}>
                        <Form.Item {...restField} name={[name, 'name']} rules={[{ required: true }]}>
                          <Input placeholder="训练日名称" />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item {...restField} name={[name, 'dayOfWeek']} rules={[{ required: true }]}>
                          <InputNumber min={0} max={6} placeholder="星期(0-6)" style={{ width: '100%' }} />
                        </Form.Item>
                      </Col>
                      <Col span={8}>
                        <Form.Item {...restField} name={[name, 'restDay']} valuePropName="checked">
                          <Select>
                            <Option value={false}>训练日</Option>
                            <Option value={true}>休息日</Option>
                          </Select>
                        </Form.Item>
                      </Col>
                    </Row>

                    <Form.List name={[name, 'exercises']}>
                      {(exerciseFields, { add: addExercise, remove: removeExercise }) => (
                        <>
                          {exerciseFields.map((exerciseField) => (
                            <Row key={exerciseField.key} gutter={8} style={{ marginBottom: 8 }}>
                              <Col span={8}>
                                <Form.Item {...exerciseField} name={[exerciseField.name, 'name']} rules={[{ required: true }]}>
                                  <Input placeholder="动作名称" />
                                </Form.Item>
                              </Col>
                              <Col span={4}>
                                <Form.Item {...exerciseField} name={[exerciseField.name, 'sets']} rules={[{ required: true }]}>
                                  <InputNumber placeholder="组数" style={{ width: '100%' }} />
                                </Form.Item>
                              </Col>
                              <Col span={4}>
                                <Form.Item {...exerciseField} name={[exerciseField.name, 'reps']}>
                                  <InputNumber placeholder="次数" style={{ width: '100%' }} />
                                </Form.Item>
                              </Col>
                              <Col span={6}>
                                <Form.Item {...exerciseField} name={[exerciseField.name, 'restSeconds']} rules={[{ required: true }]}>
                                  <InputNumber placeholder="休息(秒)" style={{ width: '100%' }} />
                                </Form.Item>
                              </Col>
                              <Col span={2}>
                                <Button type="text" danger onClick={() => removeExercise(exerciseField.name)}>
                                  删除
                                </Button>
                              </Col>
                            </Row>
                          ))}
                          <Button type="dashed" onClick={() => addExercise()} block size="small">
                            添加动作
                          </Button>
                        </>
                      )}
                    </Form.List>

                    <Button type="text" danger onClick={() => remove(name)} style={{ marginTop: 8 }}>
                      删除此训练日
                    </Button>
                  </Card>
                ))}
                <Button type="dashed" onClick={() => add()} block>
                  添加训练日
                </Button>
              </>
            )}
          </Form.List>

          <Divider>训练建议</Divider>
          <Form.List name="tips">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }) => (
                  <Row key={key} gutter={8} style={{ marginBottom: 8 }}>
                    <Col span={22}>
                      <Form.Item {...restField} name={[name]} rules={[{ required: true }]}>
                        <Input placeholder="训练建议" />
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
                  添加建议
                </Button>
              </>
            )}
          </Form.List>
        </Form>
      </Modal>

      {/* AI生成训练计划模态框 */}
      <Modal
        title="AI生成训练计划"
        open={aiModalVisible}
        onCancel={() => { setAiModalVisible(false); setAiResult(null); }}
        width={900}
        footer={null}
        destroyOnClose
      >
        <Spin spinning={aiGenerating} tip="AI正在生成训练计划...">
          {!aiResult ? (
            <Form form={aiForm} layout="vertical" onFinish={handleAIGenerate}>
              <Row gutter={16}>
                <Col span={12}>
                  <Form.Item label="健身目标" name="fitnessGoal" rules={[{ required: true }]} initialValue="gain_muscle">
                    <Select>
                      <Option value="lose_weight">减脂</Option>
                      <Option value="gain_muscle">增肌</Option>
                      <Option value="maintain">保持</Option>
                      <Option value="improve_health">健康</Option>
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="经验水平" name="experienceLevel" rules={[{ required: true }]} initialValue="beginner">
                    <Select>
                      <Option value="beginner">初级</Option>
                      <Option value="intermediate">中级</Option>
                      <Option value="advanced">高级</Option>
                    </Select>
                  </Form.Item>
                </Col>
              </Row>

              <Row gutter={16}>
                <Col span={8}>
                  <Form.Item label="每周训练天数" name="daysPerWeek" rules={[{ required: true }]} initialValue={3}>
                    <InputNumber min={1} max={7} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="计划周期(周)" name="durationWeeks" rules={[{ required: true }]} initialValue={4}>
                    <InputNumber min={1} max={12} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
                <Col span={8}>
                  <Form.Item label="每次时长(分钟)" name="timePerSession" initialValue={60}>
                    <InputNumber min={15} max={180} style={{ width: '100%' }} />
                  </Form.Item>
                </Col>
              </Row>

              <Form.Item label="可用器械" name="availableEquipment">
                <Select mode="multiple" placeholder="选择可用器械">
                  <Option value="none">徒手</Option>
                  <Option value="dumbbells">哑铃</Option>
                  <Option value="barbell">杠铃</Option>
                  <Option value="cable">绳索</Option>
                  <Option value="machines">器械</Option>
                  <Option value="kettlebell">壶铃</Option>
                </Select>
              </Form.Item>

              <Form.Item label="重点训练部位" name="focusAreas">
                <Select mode="multiple" placeholder="选择重点训练部位">
                  <Option value="chest">胸部</Option>
                  <Option value="back">背部</Option>
                  <Option value="shoulders">肩部</Option>
                  <Option value="arms">手臂</Option>
                  <Option value="legs">腿部</Option>
                  <Option value="core">核心</Option>
                  <Option value="full_body">全身</Option>
                </Select>
              </Form.Item>

              <Form.Item label="身体限制/注意事项" name="limitations">
                <TextArea rows={2} placeholder="例如：膝盖受伤、腰椎问题等" />
              </Form.Item>

              <Form.Item>
                <Button type="primary" htmlType="submit" icon={<RobotOutlined />} block size="large">
                  开始生成
                </Button>
              </Form.Item>
            </Form>
          ) : (
            <div>
              <Card title={aiResult.name} style={{ marginBottom: 16 }}>
                <p>{aiResult.description}</p>
                
                <Divider>训练安排</Divider>
                <Timeline mode="left">
                  {aiResult.schedule.map((day: any, index: number) => (
                    <Timeline.Item key={index} label={day.restDay ? '休息日' : day.name}>
                      {day.restDay ? (
                        <Tag color="default">休息恢复</Tag>
                      ) : (
                        <div>
                          {day.exercises.map((ex: any, exIndex: number) => (
                            <div key={exIndex} style={{ marginBottom: 8 }}>
                              <strong>{ex.name}</strong>
                              <span style={{ marginLeft: 8, color: '#666' }}>
                                {ex.sets}组 × {ex.reps || `${ex.duration}秒`} · 休息{ex.restSeconds}秒
                              </span>
                              {ex.notes && <div style={{ fontSize: 12, color: '#999' }}>{ex.notes}</div>}
                            </div>
                          ))}
                        </div>
                      )}
                    </Timeline.Item>
                  ))}
                </Timeline>

                <Divider>训练建议</Divider>
                <List
                  size="small"
                  dataSource={aiResult.tips}
                  renderItem={(item: string) => (
                    <List.Item>
                      <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                      {item}
                    </List.Item>
                  )}
                />
              </Card>

              <Space style={{ width: '100%', justifyContent: 'center' }}>
                <Button onClick={() => setAiResult(null)} icon={<ReloadOutlined />}>
                  重新生成
                </Button>
                <Button type="primary" onClick={handleSaveAIPlan} icon={<PlusOutlined />}>
                  保存计划
                </Button>
              </Space>
            </div>
          )}
        </Spin>
      </Modal>

      {/* 查看训练计划详情模态框 */}
      <Modal
        title="训练计划详情"
        open={viewModalVisible}
        onCancel={() => setViewModalVisible(false)}
        footer={null}
        width={800}
      >
        {viewingPlan && (
          <div>
            <h2>{viewingPlan.name}</h2>
            <p style={{ color: '#666' }}>{viewingPlan.description}</p>
            
            <Row gutter={16} style={{ marginTop: 16, marginBottom: 16 }}>
              <Col span={6}>
                <Tag color="blue">{goalMap[viewingPlan.goal]}</Tag>
              </Col>
              <Col span={6}>
                <Tag color={difficultyMap[viewingPlan.difficulty]?.color}>
                  {difficultyMap[viewingPlan.difficulty]?.label}
                </Tag>
              </Col>
              <Col span={6}>周期: {viewingPlan.durationWeeks}周</Col>
              <Col span={6}>每周: {viewingPlan.daysPerWeek}天</Col>
            </Row>

            <Divider>训练日程</Divider>
            <Tabs>
              {viewingPlan.schedule?.map((day, index) => (
                <TabPane tab={day.name || `第${index + 1}天`} key={index}>
                  {day.restDay ? (
                    <Card>
                      <div style={{ textAlign: 'center', padding: 32 }}>
                        <Tag size="large">休息日 - 恢复训练</Tag>
                      </div>
                    </Card>
                  ) : (
                    <List
                      bordered
                      dataSource={day.exercises}
                      renderItem={(exercise: any) => (
                        <List.Item>
                          <List.Item.Meta
                            title={exercise.name}
                            description={exercise.notes}
                          />
                          <div>
                            {exercise.sets}组 × {exercise.reps || `${exercise.duration}秒`}
                            <br />
                            <span style={{ fontSize: 12, color: '#999' }}>休息{exercise.restSeconds}秒</span>
                          </div>
                        </List.Item>
                      )}
                    />
                  )}
                </TabPane>
              ))}
            </Tabs>

            {viewingPlan.tips && viewingPlan.tips.length > 0 && (
              <>
                <Divider>训练建议</Divider>
                <List
                  bordered
                  dataSource={viewingPlan.tips}
                  renderItem={(tip: string) => (
                    <List.Item>
                      <CheckCircleOutlined style={{ color: '#52c41a', marginRight: 8 }} />
                      {tip}
                    </List.Item>
                  )}
                />
              </>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};

export default WorkoutPlans;
