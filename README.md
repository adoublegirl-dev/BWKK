# 帮我看看 - BWKK

基于地理位置的众包互助社区

## 项目结构

```
├── server/          # 后端 (Express + Prisma + SQLite)
│   ├── prisma/      # 数据库 Schema
│   └── src/         # 源代码
├── h5/              # 前端 H5 (Vue3 + Vant4 + Pinia)
└── README.md
```

## 快速开始

### 后端

```bash
cd server
npm install
npx prisma generate
npx prisma db push
cp .env.example .env  # 配置环境变量
npm start
```

### 前端

```bash
cd h5
npm install
npm run dev
```

## 环境变量

后端需要在 `server/` 目录下创建 `.env` 文件：

```
PORT=5090
JWT_SECRET=your-secret-key
RESEND_API_KEY=your-resend-key
```

## 技术栈

- **后端**: Express.js, Prisma ORM, better-sqlite3, Resend (邮件)
- **前端**: Vue 3, Vant 4, Pinia, Vue Router
