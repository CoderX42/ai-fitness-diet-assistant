import React from 'react';
import { Tabs, Form, Input, Button, Card, Switch, Select, message } from 'antd';
import { SaveOutlined, SafetyOutlined, NotificationOutlined, ApiOutlined } from '@ant-design/icons';

const Settings: React.FC = () => {
  const [profileForm] = Form.useForm();
  const [systemForm] = Form.useForm();
  const [aiForm] = Form.useForm();

  const handleSaveProfile = (values: any) => {
    message.success('个人资料保存成功');
  };

  const handleSaveSystem = (values: any) => {
    message.success('系统设置保存成功');
  };

  const handleSaveAI = (values: any) => {
    message.success('AI设置保存成功');
  };

  const items = [
    {
      key: 'profile',
      label: '个人资料',
      icon: <SafetyOutlined />,
      children: (
        <Card>
          <Form
            form={profileForm}
            layout="vertical"
            onFinish={handleSaveProfile}
          >
            <Form.Item
              label="昵称"
              name="nickname"
              rules={[{ required: true, message: '请输入昵称' }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="邮箱"
              name="email"
              rules={[
                { required: true, message: '请输入邮箱' },
                { type: 'email', message: '请输入有效的邮箱地址' },
              ]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="手机号"
              name="phone"
            >
              <Input />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                保存修改
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'system',
      label: '系统设置',
      icon: <NotificationOutlined />,
      children: (
        <Card>
          <Form
            form={systemForm}
            layout="vertical"
            onFinish={handleSaveSystem}
          >
            <Form.Item
              label="网站名称"
              name="siteName"
              initialValue="AI饮食健身助手"
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="网站描述"
              name="siteDescription"
            >
              <Input.TextArea rows={3} />
            </Form.Item>
            <Form.Item
              label="用户注册"
              name="allowRegistration"
              valuePropName="checked"
              initialValue={true}
            >
              <Switch />
            </Form.Item>
            <Form.Item
              label="邮件通知"
              name="emailNotification"
              valuePropName="checked"
              initialValue={true}
            >
              <Switch />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                保存设置
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
    {
      key: 'ai',
      label: 'AI配置',
      icon: <ApiOutlined />,
      children: (
        <Card>
          <Form
            form={aiForm}
            layout="vertical"
            onFinish={handleSaveAI}
          >
            <Form.Item
              label="OpenAI API Key"
              name="openaiApiKey"
            >
              <Input.Password placeholder="sk-..." />
            </Form.Item>
            <Form.Item
              label="AI模型"
              name="aiModel"
              initialValue="gpt-4"
            >
              <Select>
                <Select.Option value="gpt-4">GPT-4</Select.Option>
                <Select.Option value="gpt-4-turbo">GPT-4 Turbo</Select.Option>
                <Select.Option value="gpt-3.5-turbo">GPT-3.5 Turbo</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item
              label="温度参数"
              name="temperature"
              initialValue={0.7}
            >
              <Select>
                <Select.Option value={0.1}>精确 (0.1)</Select.Option>
                <Select.Option value={0.5}>平衡 (0.5)</Select.Option>
                <Select.Option value={0.7}>创意 (0.7)</Select.Option>
                <Select.Option value={1.0}>随机 (1.0)</Select.Option>
              </Select>
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" icon={<SaveOutlined />}>
                保存配置
              </Button>
            </Form.Item>
          </Form>
        </Card>
      ),
    },
  ];

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">系统设置</h1>
      </div>

      <Tabs
        defaultActiveKey="profile"
        items={items}
        type="card"
      />
    </div>
  );
};

export default Settings;
