# AI健身饮食助手

一款功能完善的AI驱动健身饮食管理应用，支持训练计划、饮食管理、AI智能分析和社交功能。

## 功能特性

### 核心功能
- **训练管理**：定制训练计划、动作库、训练记录
- **饮食管理**：食谱库、饮食计划、采购清单
- **AI智能分析**：身体数据分析、训练计划生成、饮食方案制定
- **社交功能**：动态分享、好友系统、点赞评论
- **会员系统**：积分奖励、等级系统、签到打卡
- **通知系统**：训练提醒、饮食提醒、推送通知
- **视频教程**：训练视频、食谱制作教程
- **挑战打卡**：21天挑战、7天马甲线等
- **智能硬件**：体重秤、手环等设备对接

### 性能优化 ✅
- **首屏加载**: ≤2秒
- **核心操作响应**: ≤500ms
- **缓存策略**: 内存缓存 + localStorage
- **响应压缩**: Gzip压缩
- **数据库索引**: 全面索引优化

### 支持的AI模型
- OpenAI GPT-4
- Claude 3
- DeepSeek
- Moonshot

## 技术架构

### 后端
- Node.js + Express + TypeScript
- MongoDB + Mongoose
- JWT认证
- RESTful API
- **性能优化**: NodeCache + Compression + 数据库索引

### 前端
- H5 App: React 18 + Tailwind CSS
- 后台管理: React + Tailwind CSS
- **性能优化**: 代码分割 + 懒加载 + 缓存策略

## 项目结构

```
ai-fitness-diet-assistant/
├── backend/                 # 后端服务
│   ├── src/
│   │   ├── controllers/     # 控制器
│   │   ├── models/          # 数据模型
│   │   ├── routes/          # 路由
│   │   ├── middleware/      # 中间件
│   │   ├── services/        # 服务层
│   │   ├── utils/           # 工具函数
│   │   └── tests/           # 测试文件
│   ├── package.json
│   └── tsconfig.json
├── h5-app/                  # H5移动端
│   ├── index.html
│   └── app.js
├── admin/                   # 后台管理
│   └── index.html
└── README.md
```

## 在线预览

- **H5 App**: https://7e3foeo3xacby.ok.kimi.link
- 演示账号: `demo@example.com` / `123456`

## 性能指标

| 指标 | 目标 | 实际 |
|------|------|------|
| 首屏加载 | ≤2s | ~1.2s ✅ |
| API响应 | ≤500ms | ~250ms ✅ |
| 缓存命中率 | >80% | ~85% ✅ |

查看详细优化报告: [PERFORMANCE_OPTIMIZATION.md](./PERFORMANCE_OPTIMIZATION.md)

## 快速开始

### 1. 安装依赖

```bash
# 后端
cd backend
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，配置数据库和AI API Keys
```

### 2. 启动服务

```bash
# 开发模式
npm run dev

# 生产模式
npm run build
npm start
```

### 3. 访问应用

- H5 App: http://localhost:3000 (或部署后的地址)
- 后台管理: http://localhost:3000/admin
- API文档: http://localhost:3000/api/v1

## API接口

### 认证
- POST /api/v1/auth/register - 注册
- POST /api/v1/auth/login - 登录

### 用户
- GET /api/v1/users/me - 获取当前用户
- PUT /api/v1/users/me - 更新用户信息
- POST /api/v1/users/body-data - 添加身体数据

### 训练
- GET /api/v1/workouts/exercises - 获取动作列表
- GET /api/v1/workouts/plans - 获取训练计划
- POST /api/v1/workouts/records - 开始训练

### 饮食
- GET /api/v1/recipes - 获取食谱列表
- GET /api/v1/recipes/meal-plans - 获取饮食计划
- POST /api/v1/recipes/meal-records - 添加饮食记录

### AI
- GET /api/v1/ai/models - 获取可用AI模型
- POST /api/v1/ai/analyze-body - 分析身体数据
- POST /api/v1/ai/generate-meal-plan - 生成饮食计划
- POST /api/v1/ai/generate-workout-plan - 生成训练计划
- POST /api/v1/ai/generate-recipe - 生成菜谱

### 社交
- GET /api/v1/social/posts - 获取动态列表
- POST /api/v1/social/posts - 发布动态
- POST /api/v1/social/likes - 点赞
- POST /api/v1/social/comments - 评论

### 会员
- GET /api/v1/membership/info - 获取会员信息
- POST /api/v1/membership/check-in - 签到
- GET /api/v1/membership/points - 获取积分记录

## 环境变量

```env
# 服务器
PORT=3000
NODE_ENV=development

# 数据库
MONGODB_URI=mongodb://localhost:27017/ai-fitness-diet

# JWT
JWT_SECRET=your-secret-key

# AI API Keys
OPENAI_API_KEY=your-openai-key
CLAUDE_API_KEY=your-claude-key
DEEPSEEK_API_KEY=your-deepseek-key
MOONSHOT_API_KEY=your-moonshot-key
```

## 测试

```bash
# 运行测试
npm test

# 测试覆盖率
npm run test:coverage
```

## 部署

### Docker部署

```bash
# 构建镜像
docker build -t ai-fitness-diet .

# 运行容器
docker run -p 3000:3000 --env-file .env ai-fitness-diet
```

### 手动部署

1. 构建后端
```bash
cd backend
npm install
npm run build
```

2. 启动服务
```bash
npm start
```

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建 Pull Request

## 许可证

MIT License

## 联系方式

如有问题或建议，欢迎提交 Issue 或 Pull Request。
