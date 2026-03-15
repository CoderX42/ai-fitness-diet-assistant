import React, { useState } from 'react';
import { PlusOutlined, EditOutlined, DeleteOutlined, SearchOutlined, PlayCircleOutlined, EyeOutlined, HeartOutlined } from '@ant-design/icons';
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

const mockVideos = [
  { id: '1', title: 'HIIT燃脂训练', description: '20分钟高强度间歇训练', thumbnail: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400', duration: '20:00', category: 'workout', difficulty: 'intermediate', instructor: '张教练', views: 12500, likes: 890, status: 'active' },
  { id: '2', title: '健康早餐制作', description: '营养丰富的燕麦粥', thumbnail: 'https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=400', duration: '10:00', category: 'recipe', difficulty: 'beginner', instructor: '李厨师', views: 8300, likes: 650, status: 'active' },
  { id: '3', title: '瑜伽入门', description: '适合初学者的瑜伽基础动作', thumbnail: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400', duration: '30:00', category: 'workout', difficulty: 'beginner', instructor: '王瑜伽师', views: 15200, likes: 1200, status: 'active' },
  { id: '4', title: '增肌训练指南', description: '全身力量训练计划', thumbnail: 'https://images.unsplash.com/photo-1581009146145-b5ef050c149a?w=400', duration: '40:00', category: 'workout', difficulty: 'advanced', instructor: '刘教练', views: 9800, likes: 750, status: 'inactive' },
];

const Videos: React.FC = () => {
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingVideo, setEditingVideo] = useState<any>(null);
  const [form] = Form.useForm();

  const handleEdit = (video: any) => {
    setEditingVideo(video);
    form.setFieldsValue(video);
    setIsModalVisible(true);
  };

  const handleAdd = () => {
    setEditingVideo(null);
    form.resetFields();
    setIsModalVisible(true);
  };

  const handleModalOk = () => {
    form.validateFields().then(() => {
      message.success(editingVideo ? '更新成功' : '创建成功');
      setIsModalVisible(false);
    });
  };

  const columns = [
    {
      title: '视频',
      dataIndex: 'title',
      key: 'title',
      render: (title: string, record: any) => (
        <div className="flex items-center gap-3">
          <div className="relative">
            <img src={record.thumbnail} alt={title} className="w-24 h-16 rounded-lg object-cover" />
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-lg">
              <PlayCircleOutlined className="text-white text-xl" />
            </div>
          </div>
          <div>
            <div className="font-medium">{title}</div>
            <div className="text-xs text-gray-400">{record.duration} · {record.instructor}</div>
          </div>
        </div>
      ),
    },
    {
      title: '类型',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => (
        <Tag color={category === 'workout' ? 'blue' : 'green'}>
          {category === 'workout' ? '训练' : '食谱'}
        </Tag>
      ),
    },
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
    {
      title: '数据',
      key: 'stats',
      render: (_: any, record: any) => (
        <div className="text-sm">
          <div className="flex items-center gap-1">
            <EyeOutlined className="text-gray-400" /> {record.views}
          </div>
          <div className="flex items-center gap-1 text-gray-400 mt-1">
            <HeartOutlined /> {record.likes}
          </div>
        </div>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      render: (status: string) => (
        <Tag color={status === 'active' ? 'success' : 'default'}>
          {status === 'active' ? '已上架' : '已下架'}
        </Tag>
      ),
    },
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
          <h1 className="text-2xl font-bold">视频教程</h1>
          <p className="text-sm text-gray-400 mt-1">管理视频教程内容</p>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd} style={{ backgroundColor: THEME.primary }}>
          上传视频
        </Button>
      </div>

      <Card className="mb-4">
        <Search placeholder="搜索视频" allowClear enterButton={<SearchOutlined />} size="large" style={{ width: 400 }} />
      </Card>

      <Card>
        <Table dataSource={mockVideos} columns={columns} rowKey="id" />
      </Card>

      <Modal
        title={editingVideo ? '编辑视频' : '上传视频'}
        open={isModalVisible}
        onOk={handleModalOk}
        onCancel={() => setIsModalVisible(false)}
        width={600}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label="视频标题" rules={[{ required: true }]}>
            <Input placeholder="请输入视频标题" />
          </Form.Item>
          <Form.Item name="description" label="视频描述">
            <TextArea rows={2} placeholder="请输入视频描述" />
          </Form.Item>
          <Form.Item name="instructor" label="教练/作者" rules={[{ required: true }]}>
            <Input placeholder="请输入教练或作者名称" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-4">
            <Form.Item name="category" label="类型" rules={[{ required: true }]}>
              <Select placeholder="请选择类型">
                <Option value="workout">训练</Option>
                <Option value="recipe">食谱</Option>
                <Option value="tutorial">教程</Option>
              </Select>
            </Form.Item>
            <Form.Item name="difficulty" label="难度" rules={[{ required: true }]}>
              <Select placeholder="请选择难度">
                <Option value="beginner">初级</Option>
                <Option value="intermediate">中级</Option>
                <Option value="advanced">高级</Option>
              </Select>
            </Form.Item>
          </div>
        </Form>
      </Modal>
    </div>
  );
};

export default Videos;
