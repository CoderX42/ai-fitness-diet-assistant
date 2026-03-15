import React, { useState } from 'react';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined } from '@ant-design/icons';
import { Card, Table, Button, Input, Tag, Space, Modal, Form, Select, message } from 'antd';

const { Search } = Input;
const { Option } = Select;
const { TextArea } = Input;

const THEME = {
  primary: '#002FA7',
  success: '#52C41A',
  warning: '#FAAD14',
  danger: '#F5222D',
};

const mockExercises = [
  { id: '1', name: '俯卧撑', muscle: '胸部', difficulty: 'beginner', equipment: '无器械', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=200' },
  { id: '2', name: '深蹲', muscle: '腿部', difficulty: 'beginner', equipment: '无器械', image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=200' },
  { id: '3', name: '平板支撑', muscle: '核心', difficulty: 'intermediate', equipment: '无器械', image: 'https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?w=200' },
  { id: '4', name: '引体向上', muscle: '背部', difficulty: 'advanced', equipment: '单杠', image: 'https://images.unsplash.com/photo-1598971639058-211a74a96f6f?w=200' },
  { id: '5', name: '哑铃弯举', muscle: '手臂', difficulty: 'beginner', equipment: '哑铃', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=200' },
];

const Exercises: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingExercise, setEditingExercise] = useState<any>(null);
  const [form] = Form.useForm();

  const handleEdit = (exercise: any) => {
    setEditingExercise(exercise);
    form.setFieldsValue(exercise);
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingExercise(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(() => {
      message.success(editingExercise ? '更新成功' : '创建成功');
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: '动作',
      dataIndex: 'name',
      key: 'name',
      render: (name: string, record: any) => (
        <div className="flex items-center gap-3">
          <img src={record.image} alt={name} className="w-12 h-12 rounded-lg object-cover" />
          <span className="font-medium">{name}</span>
        </div>
      ),
    },
    { title: '目标肌群', dataIndex: 'muscle', key: 'muscle' },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (difficulty: string) => {
        const map: Record<string, { color: string; text: string }> = {
          beginner: { color: 'success', text: '初级' },
          intermediate: { color: 'warning', text: '中级' },
          advanced: { color: 'error', text: '高级' },
        };
        const { color, text } = map[difficulty];
        return <Tag color={color}>{text}</Tag>;
      },
    },
    { title: '器械', dataIndex: 'equipment', key: 'equipment' },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: any) => (
        <Space>
          <Button type="text" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Button type="text" danger icon={<DeleteOutlined />} />
        </Space>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">动作库</h1>
          <p className="text-sm text-gray-400 mt-1">管理训练动作库</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd} style={{ backgroundColor: THEME.primary }}>
          添加动作
        </Button>
      </div>

      <Card className="mb-4">
        <Search placeholder="搜索动作" allowClear enterButton={<SearchOutlined />} size="large" style={{ width: 400 }} />
      </Card>

      <Card>
        <Table dataSource={mockExercises} columns={columns} rowKey="id" />
      </Card>

      <Modal
        title={editingExercise ? '编辑动作' : '添加动作'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="name" label="动作名称" rules={[{ required: true }]}>
            <Input placeholder="请输入动作名称" />
          </Form.Item>
          <Form.Item name="muscle" label="目标肌群" rules={[{ required: true }]}>
            <Input placeholder="请输入目标肌群" />
          </Form.Item>
          <Form.Item name="difficulty" label="难度" rules={[{ required: true }]}>
            <Select placeholder="请选择难度">
              <Option value="beginner">初级</Option>
              <Option value="intermediate">中级</Option>
              <Option value="advanced">高级</Option>
            </Select>
          </Form.Item>
          <Form.Item name="equipment" label="所需器械">
            <Input placeholder="请输入所需器械，无器械填无器械" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Exercises;
