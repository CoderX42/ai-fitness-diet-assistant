import React, { useState } from 'react';
import { Table, Button, Tag, Space, Modal, Form, Input, Select, Upload } from 'antd';
import { PlusOutlined, UploadOutlined } from '@ant-design/icons';

const Exercises: React.FC = () => {
  const [loading] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [form] = Form.useForm();

  const columns = [
    {
      title: '动作名称',
      dataIndex: 'name',
      key: 'name',
    },
    {
      title: '分类',
      dataIndex: 'category',
      key: 'category',
      render: (category: string) => {
        const categoryMap: Record<string, string> = {
          'strength': '力量训练',
          'cardio': '有氧运动',
          'flexibility': '柔韧性',
          'balance': '平衡训练',
          'sport': '运动专项',
        };
        return categoryMap[category] || category;
      },
    },
    {
      title: '目标肌群',
      dataIndex: 'muscleGroups',
      key: 'muscleGroups',
      render: (groups: string[]) => (
        <Space>
          {groups?.map((group) => (
            <Tag key={group}>{group}</Tag>
          ))}
        </Space>
      ),
    },
    {
      title: '难度',
      dataIndex: 'difficulty',
      key: 'difficulty',
      render: (difficulty: string) => {
        const colorMap: Record<string, string> = {
          'beginner': 'green',
          'intermediate': 'orange',
          'advanced': 'red',
        };
        const labelMap: Record<string, string> = {
          'beginner': '初级',
          'intermediate': '中级',
          'advanced': '高级',
        };
        return <Tag color={colorMap[difficulty]}>{labelMap[difficulty]}</Tag>;
      },
    },
    {
      title: '操作',
      key: 'action',
      render: () => (
        <Space>
          <Button type="text">编辑</Button>
          <Button type="text" danger>删除</Button>
        </Space>
      ),
    },
  ];

  const handleAdd = () => {
    form.resetFields();
    setModalVisible(true);
  };

  const handleSubmit = (values: any) => {
    console.log('提交数据:', values);
    setModalVisible(false);
  };

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">训练动作管理</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleAdd}>
          添加动作
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={[]}
        loading={loading}
        rowKey="id"
      />

      <Modal
        title="添加训练动作"
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => form.submit()}
        width={700}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="动作名称"
            name="name"
            rules={[{ required: true, message: '请输入动作名称' }]}
          >
            <Input />
          </Form.Item>
          <Form.Item
            label="分类"
            name="category"
            rules={[{ required: true, message: '请选择分类' }]}
          >
            <Select>
              <Select.Option value="strength">力量训练</Select.Option>
              <Select.Option value="cardio">有氧运动</Select.Option>
              <Select.Option value="flexibility">柔韧性</Select.Option>
              <Select.Option value="balance">平衡训练</Select.Option>
              <Select.Option value="sport">运动专项</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="目标肌群"
            name="muscleGroups"
            rules={[{ required: true, message: '请选择目标肌群' }]}
          >
            <Select mode="multiple">
              <Select.Option value="chest">胸部</Select.Option>
              <Select.Option value="back">背部</Select.Option>
              <Select.Option value="shoulders">肩部</Select.Option>
              <Select.Option value="arms">手臂</Select.Option>
              <Select.Option value="legs">腿部</Select.Option>
              <Select.Option value="core">核心</Select.Option>
              <Select.Option value="full_body">全身</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="难度"
            name="difficulty"
            rules={[{ required: true, message: '请选择难度' }]}
          >
            <Select>
              <Select.Option value="beginner">初级</Select.Option>
              <Select.Option value="intermediate">中级</Select.Option>
              <Select.Option value="advanced">高级</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item
            label="动作说明"
            name="description"
          >
            <Input.TextArea rows={4} />
          </Form.Item>
          <Form.Item
            label="动作图片/视频"
            name="media"
          >
            <Upload>
              <Button icon={<UploadOutlined />}>上传文件</Button>
            </Upload>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Exercises;
