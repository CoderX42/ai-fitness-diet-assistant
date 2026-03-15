# AI健身饮食助手 - Linux云服务器部署指南

## 目录
1. [环境准备](#环境准备)
2. [后端服务部署](#后端服务部署)
3. [后台管理系统部署](#后台管理系统部署)
4. [App打包发布](#app打包发布)
5. [域名与SSL配置](#域名与ssl配置)
6. [数据库配置](#数据库配置)
7. [监控与维护](#监控与维护)

---

## 环境准备

### 1. 服务器要求

| 配置项 | 最低要求 | 推荐配置 |
|--------|----------|----------|
| CPU | 2核 | 4核 |
| 内存 | 4GB | 8GB |
| 硬盘 | 50GB SSD | 100GB SSD |
| 带宽 | 5Mbps | 10Mbps |
| 系统 | CentOS 7+/Ubuntu 18.04+ | Ubuntu 22.04 LTS |

### 2. 安装基础依赖

```bash
# 更新系统
sudo apt update && sudo apt upgrade -y

# 安装必要工具
sudo apt install -y curl wget git vim nginx docker.io docker-compose

# 启动Docker
sudo systemctl start docker
sudo systemctl enable docker

# 安装Node.js 18.x
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# 安装PM2
sudo npm install -g pm2

# 安装MySQL客户端（用于连接数据库）
sudo apt install -y mysql-client
```

### 3. 配置防火墙

```bash
# 开放必要端口
sudo ufw allow 22/tcp      # SSH
sudo ufw allow 80/tcp      # HTTP
sudo ufw allow 443/tcp     # HTTPS
sudo ufw allow 3306/tcp    # MySQL（建议限制IP）
sudo ufw allow 6379/tcp    # Redis（建议限制IP）
sudo ufw allow 8080/tcp    # 后端API
sudo ufw enable
```

---

## 后端服务部署

### 1. 项目结构

```
/opt/ai-fitness/
├── backend/           # 后端服务
│   ├── src/
│   ├── package.json
│   └── .env
├── admin/             # 后台管理系统
│   └── dist/
├── docker-compose.yml
└── nginx.conf
```

### 2. Docker Compose配置

创建 `/opt/ai-fitness/docker-compose.yml`:

```yaml
version: '3.8'

services:
  # MySQL数据库
  mysql:
    image: mysql:8.0
    container_name: ai-fitness-mysql
    restart: always
    environment:
      MYSQL_ROOT_PASSWORD: your_strong_password
      MYSQL_DATABASE: ai_fitness
      MYSQL_USER: aifitness
      MYSQL_PASSWORD: your_db_password
    volumes:
      - mysql_data:/var/lib/mysql
      - ./init.sql:/docker-entrypoint-initdb.d/init.sql
    ports:
      - "3306:3306"
    command: --default-authentication-plugin=mysql_native_password

  # Redis缓存
  redis:
    image: redis:7-alpine
    container_name: ai-fitness-redis
    restart: always
    volumes:
      - redis_data:/data
    ports:
      - "6379:6379"
    command: redis-server --appendonly yes --requirepass your_redis_password

  # 后端API服务
  backend:
    build: ./backend
    container_name: ai-fitness-backend
    restart: always
    environment:
      NODE_ENV: production
      DB_HOST: mysql
      DB_PORT: 3306
      DB_NAME: ai_fitness
      DB_USER: aifitness
      DB_PASS: your_db_password
      REDIS_HOST: redis
      REDIS_PORT: 6379
      REDIS_PASS: your_redis_password
      JWT_SECRET: your_jwt_secret_key
      OPENAI_API_KEY: your_openai_api_key
    ports:
      - "8080:8080"
    depends_on:
      - mysql
      - redis
    volumes:
      - ./backend/logs:/app/logs
      - ./backend/uploads:/app/uploads

  # Nginx反向代理
  nginx:
    image: nginx:alpine
    container_name: ai-fitness-nginx
    restart: always
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
      - ./admin/dist:/usr/share/nginx/html/admin
      - ./cert:/etc/nginx/cert
    depends_on:
      - backend

volumes:
  mysql_data:
  redis_data:
```

### 3. 后端服务代码

创建 `/opt/ai-fitness/backend/Dockerfile`:

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY . .

EXPOSE 8080

CMD ["node", "src/index.js"]
```

创建 `/opt/ai-fitness/backend/package.json`:

```json
{
  "name": "ai-fitness-backend",
  "version": "1.0.0",
  "description": "AI健身饮食助手后端服务",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js"
  },
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "helmet": "^7.0.0",
    "compression": "^1.7.4",
    "morgan": "^1.10.0",
    "dotenv": "^16.3.1",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.2",
    "mysql2": "^3.6.0",
    "sequelize": "^6.32.1",
    "redis": "^4.6.7",
    "ioredis": "^5.3.2",
    "multer": "^1.4.5-lts.1",
    "sharp": "^0.32.4",
    "axios": "^1.4.0",
    "openai": "^4.0.0",
    "node-schedule": "^2.1.1",
    "winston": "^3.10.0",
    "express-rate-limit": "^6.10.0",
    "joi": "^17.9.2",
    "uuid": "^9.0.0",
    "dayjs": "^1.11.9"
  },
  "devDependencies": {
    "nodemon": "^3.0.1"
  }
}
```

### 4. Nginx配置

创建 `/opt/ai-fitness/nginx.conf`:

```nginx
events {
    worker_connections 1024;
}

http {
    include /etc/nginx/mime.types;
    default_type application/octet-stream;

    # 日志格式
    log_format main '$remote_addr - $remote_user [$time_local] "$request" '
                    '$status $body_bytes_sent "$http_referer" '
                    '"$http_user_agent" "$http_x_forwarded_for"';

    access_log /var/log/nginx/access.log main;
    error_log /var/log/nginx/error.log;

    # Gzip压缩
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/json application/javascript application/xml+rss application/rss+xml font/truetype font/opentype application/vnd.ms-fontobject image/svg+xml;

    # 后端API代理
    upstream backend {
        server backend:8080;
    }

    # HTTP重定向到HTTPS
    server {
        listen 80;
        server_name your-domain.com www.your-domain.com;
        return 301 https://$server_name$request_uri;
    }

    # HTTPS服务器
    server {
        listen 443 ssl http2;
        server_name your-domain.com www.your-domain.com;

        # SSL证书
        ssl_certificate /etc/nginx/cert/fullchain.pem;
        ssl_certificate_key /etc/nginx/cert/privkey.pem;
        ssl_protocols TLSv1.2 TLSv1.3;
        ssl_ciphers ECDHE-ECDSA-AES128-GCM-SHA256:ECDHE-RSA-AES128-GCM-SHA256:ECDHE-ECDSA-AES256-GCM-SHA384:ECDHE-RSA-AES256-GCM-SHA384;
        ssl_prefer_server_ciphers off;

        # 安全响应头
        add_header X-Frame-Options "SAMEORIGIN" always;
        add_header X-Content-Type-Options "nosniff" always;
        add_header X-XSS-Protection "1; mode=block" always;
        add_header Referrer-Policy "strict-origin-when-cross-origin" always;

        # 后端API
        location /api/ {
            proxy_pass http://backend/;
            proxy_http_version 1.1;
            proxy_set_header Upgrade $http_upgrade;
            proxy_set_header Connection 'upgrade';
            proxy_set_header Host $host;
            proxy_set_header X-Real-IP $remote_addr;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_set_header X-Forwarded-Proto $scheme;
            proxy_cache_bypass $http_upgrade;
            
            # 超时设置
            proxy_connect_timeout 60s;
            proxy_send_timeout 60s;
            proxy_read_timeout 60s;
        }

        # 后台管理系统
        location /admin {
            alias /usr/share/nginx/html/admin;
            try_files $uri $uri/ /admin/index.html;
            index index.html;
        }

        # 静态资源缓存
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 30d;
            add_header Cache-Control "public, immutable";
        }

        # 上传文件
        location /uploads/ {
            alias /app/uploads/;
            expires 7d;
        }
    }
}
```

### 5. 启动服务

```bash
cd /opt/ai-fitness

# 创建必要目录
mkdir -p backend/logs backend/uploads cert

# 启动Docker服务
sudo docker-compose up -d

# 查看服务状态
sudo docker-compose ps

# 查看日志
sudo docker-compose logs -f backend
```

---

## 后台管理系统部署

### 1. 构建生产版本

```bash
cd /path/to/admin-v2

# 安装依赖
npm install

# 构建生产版本
npm run build

# 将构建产物复制到服务器
scp -r dist/* root@your-server:/opt/ai-fitness/admin/dist/
```

### 2. 或者直接使用静态HTML版本

```bash
# 复制已准备好的后台管理文件
sudo cp -r /path/to/admin-v2/* /opt/ai-fitness/admin/dist/
```

### 3. 重启Nginx

```bash
sudo docker-compose restart nginx
```

---

## App打包发布

### 1. H5版本部署

```bash
# 使用HBuilderX打包H5
# 将打包后的文件上传到服务器
scp -r unpackage/dist/build/h5/* root@your-server:/var/www/ai-fitness-h5/
```

### 2. 微信小程序发布

```bash
# 使用HBuilderX
# 1. 选择 发行 -> 小程序-微信
# 2. 填写小程序AppID
# 3. 点击发行
# 4. 使用微信开发者工具上传
```

### 3. Android App打包

```bash
# 使用HBuilderX
# 1. 选择 发行 -> 原生App-云打包
# 2. 选择Android证书
# 3. 填写包名：com.ai.fitness
# 4. 点击打包

# 或使用离线打包
# 1. 下载Android离线SDK
# 2. 导入项目
# 3. 配置证书
# 4. 生成APK/AAB
```

### 4. iOS App打包

```bash
# 需要Mac电脑和Apple开发者账号
# 1. 使用HBuilderX云打包或离线打包
# 2. 配置证书和描述文件
# 3. 使用Xcode Archive生成IPA
# 4. 上传到App Store Connect
```

---

## 域名与SSL配置

### 1. 申请SSL证书（Let's Encrypt）

```bash
# 安装Certbot
sudo apt install -y certbot

# 申请证书
sudo certbot certonly --standalone -d your-domain.com -d www.your-domain.com

# 复制证书到项目目录
sudo cp /etc/letsencrypt/live/your-domain.com/fullchain.pem /opt/ai-fitness/cert/
sudo cp /etc/letsencrypt/live/your-domain.com/privkey.pem /opt/ai-fitness/cert/

# 设置自动续期
sudo crontab -e
# 添加：0 0 * * * certbot renew --quiet && docker-compose restart nginx
```

### 2. 配置DNS解析

| 记录类型 | 主机记录 | 记录值 |
|----------|----------|--------|
| A | @ | 你的服务器IP |
| A | www | 你的服务器IP |
| A | api | 你的服务器IP |

---

## 数据库配置

### 1. 初始化数据库

创建 `/opt/ai-fitness/init.sql`:

```sql
-- 创建数据库
CREATE DATABASE IF NOT EXISTS ai_fitness DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE ai_fitness;

-- 用户表
CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    openid VARCHAR(100) UNIQUE,
    phone VARCHAR(20) UNIQUE,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    nickname VARCHAR(50),
    avatar VARCHAR(500),
    gender TINYINT DEFAULT 0 COMMENT '0未知 1男 2女',
    birthday DATE,
    height INT COMMENT 'cm',
    weight DECIMAL(5,2) COMMENT 'kg',
    target VARCHAR(50) COMMENT '健身目标',
    level ENUM('normal', 'vip') DEFAULT 'normal',
    points INT DEFAULT 0,
    streak INT DEFAULT 0,
    member_expiry DATE,
    status ENUM('active', 'inactive', 'banned') DEFAULT 'active',
    last_login_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_phone (phone),
    INDEX idx_openid (openid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 训练计划表
CREATE TABLE workout_plans (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    type ENUM('muscle', 'fatloss', 'shape', 'strength') NOT NULL,
    level ENUM('beginner', 'intermediate', 'advanced') NOT NULL,
    duration INT COMMENT '单次时长(分钟)',
    days INT COMMENT '总天数',
    image VARCHAR(500),
    status ENUM('draft', 'published') DEFAULT 'draft',
    ai_generated TINYINT DEFAULT 0,
    created_by BIGINT UNSIGNED,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 用户训练记录表
CREATE TABLE user_workouts (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    plan_id BIGINT UNSIGNED,
    name VARCHAR(100),
    duration INT COMMENT '训练时长(分钟)',
    calories INT COMMENT '消耗热量',
    exercises JSON COMMENT '动作记录',
    completed_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (plan_id) REFERENCES workout_plans(id),
    INDEX idx_user_date (user_id, completed_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 饮食记录表
CREATE TABLE diet_records (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    meal_type ENUM('breakfast', 'lunch', 'dinner', 'snack') NOT NULL,
    foods JSON NOT NULL,
    calories INT,
    protein DECIMAL(6,2),
    carbs DECIMAL(6,2),
    fat DECIMAL(6,2),
    record_date DATE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_user_date (user_id, record_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 食谱表
CREATE TABLE recipes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    type ENUM('breakfast', 'lunch', 'dinner', 'snack') NOT NULL,
    goal ENUM('muscle', 'fatloss', 'maintain') NOT NULL,
    calories INT,
    protein DECIMAL(6,2),
    carbs DECIMAL(6,2),
    fat DECIMAL(6,2),
    ingredients JSON,
    steps JSON,
    image VARCHAR(500),
    tags JSON,
    ai_generated TINYINT DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- AI对话记录表
CREATE TABLE ai_chats (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    role ENUM('user', 'ai') NOT NULL,
    content TEXT NOT NULL,
    type ENUM('text', 'image') DEFAULT 'text',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    INDEX idx_user_created (user_id, created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 管理员表
CREATE TABLE admins (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('super', 'admin', 'editor') DEFAULT 'admin',
    status ENUM('active', 'inactive') DEFAULT 'active',
    last_login_at DATETIME,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 插入默认管理员
INSERT INTO admins (username, password, role) VALUES 
('admin', '$2a$10$YourHashedPassword', 'super');
```

### 2. 数据库备份脚本

创建 `/opt/ai-fitness/backup.sh`:

```bash
#!/bin/bash

BACKUP_DIR="/opt/ai-fitness/backups"
DATE=$(date +%Y%m%d_%H%M%S)
DB_NAME="ai_fitness"
DB_USER="root"
DB_PASS="your_root_password"

# 创建备份目录
mkdir -p $BACKUP_DIR

# 备份数据库
docker exec ai-fitness-mysql mysqldump -u$DB_USER -p$DB_PASS $DB_NAME | gzip > $BACKUP_DIR/${DB_NAME}_${DATE}.sql.gz

# 删除7天前的备份
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete

echo "Backup completed: ${DB_NAME}_${DATE}.sql.gz"
```

```bash
# 添加执行权限
chmod +x /opt/ai-fitness/backup.sh

# 设置定时任务
crontab -e
# 添加：0 2 * * * /opt/ai-fitness/backup.sh >> /opt/ai-fitness/backup.log 2>&1
```

---

## 监控与维护

### 1. 安装监控工具

```bash
# 安装Node Exporter
docker run -d \
  --name node-exporter \
  --restart always \
  -p 9100:9100 \
  -v /proc:/host/proc:ro \
  -v /sys:/host/sys:ro \
  -v /:/rootfs:ro \
  prom/node-exporter

# 安装cAdvisor
docker run -d \
  --name cadvisor \
  --restart always \
  -p 8081:8080 \
  -v /:/rootfs:ro \
  -v /var/run:/var/run:ro \
  -v /sys:/sys:ro \
  -v /var/lib/docker/:/var/lib/docker:ro \
  google/cadvisor:latest
```

### 2. 日志管理

```bash
# 查看后端日志
sudo docker-compose logs -f --tail=100 backend

# 查看Nginx日志
sudo docker-compose logs -f --tail=100 nginx

# 清理旧日志
sudo docker system prune -f
```

### 3. 性能优化

```bash
# MySQL性能优化
sudo docker exec -it ai-fitness-mysql mysql -uroot -p -e "
SET GLOBAL max_connections = 500;
SET GLOBAL innodb_buffer_pool_size = 2147483648;
SET GLOBAL query_cache_size = 67108864;
"

# Redis性能优化
sudo docker exec -it ai-fitness-redis redis-cli CONFIG SET maxmemory 512mb
sudo docker exec -it ai-fitness-redis redis-cli CONFIG SET maxmemory-policy allkeys-lru
```

### 4. 更新部署

```bash
cd /opt/ai-fitness

# 拉取最新代码
git pull

# 重新构建并重启
sudo docker-compose down
sudo docker-compose up -d --build

# 清理旧镜像
sudo docker image prune -f
```

---

## 常见问题

### 1. 端口被占用

```bash
# 查看端口占用
sudo netstat -tulpn | grep :80

# 停止占用服务
sudo systemctl stop apache2
sudo systemctl disable apache2
```

### 2. 数据库连接失败

```bash
# 检查MySQL容器状态
sudo docker-compose ps mysql

# 查看MySQL日志
sudo docker-compose logs mysql

# 重置MySQL密码
sudo docker exec -it ai-fitness-mysql mysql -uroot -p
ALTER USER 'root'@'%' IDENTIFIED WITH mysql_native_password BY 'new_password';
FLUSH PRIVILEGES;
```

### 3. SSL证书问题

```bash
# 测试证书
openssl x509 -in /opt/ai-fitness/cert/fullchain.pem -text -noout

# 重新申请证书
sudo certbot renew --force-renewal
```

---

## 安全建议

1. **定期更新系统和依赖**
2. **使用强密码和密钥**
3. **限制数据库和Redis访问IP**
4. **启用防火墙和Fail2ban**
5. **定期备份数据**
6. **监控异常访问日志**
7. **使用HTTPS加密通信**
8. **定期安全扫描**

---

## 联系支持

如有问题，请联系：
- 邮箱：support@ai-fitness.com
- 电话：400-xxx-xxxx
