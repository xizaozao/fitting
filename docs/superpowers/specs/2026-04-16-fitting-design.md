# 虚拟试穿平台 (Fitting) — 设计文档

## 1. 项目概述

### 1.1 项目定位
虚拟试穿时尚电商平台

### 1.2 核心价值
用户无需实际试穿，通过上传照片或手动填写身材参数生成个人数字模型，即可查看服装试穿效果，降低退货率，提升购物体验。

### 1.3 目标用户
B2C 消费者端 — 普通用户上传照片试穿衣服，偏向时尚电商类 App

### 1.4 MVP 范围（第一期）
- 用户注册/登录
- 数字模型生成（拍照 + 手动填写两种方式）
- 商品浏览（品牌自有服装商品库）
- 虚拟试穿（展示试穿效果，Mock 数据）
- 个人中心（管理模型和订单）

### 1.5 后续扩展
- 真实 AI 试穿 API 接入（Kolors）
- 社交分享
- AR 试穿

---

## 2. 技术架构

### 2.1 技术栈

| 层级 | 技术选型 |
|------|----------|
| 前端框架 | Next.js 15 (App Router) |
| UI 库 | React 19 + Tailwind CSS 4 |
| 后端 | Next.js API Routes (Server Actions) |
| 数据库 | Prisma ORM + PostgreSQL |
| 文件存储 | 本地存储（后续可切换至 S3/OSS） |
| 身份认证 | NextAuth.js v5 (邮箱/手机号注册) |
| 编程语言 | TypeScript 5 |

### 2.2 项目结构

```
fitting/
├── app/                    # Next.js App Router
│   ├── (auth)/            # 认证路由组
│   │   ├── login/
│   │   └── register/
│   ├── (main)/            # 主页面路由组
│   │   ├── page.tsx       # 首页
│   │   ├── shop/
│   │   ├── tryon/
│   │   ├── model/
│   │   └── profile/
│   ├── onboarding/        # 首次引导
│   └── api/               # API 路由
├── components/            # React 组件
│   ├── ui/               # 基础 UI 组件
│   └── features/          # 业务组件
├── lib/                   # 工具函数
├── prisma/               # 数据库 schema
└── mocks/                # Mock 数据
```

---

## 3. 数据模型

### 3.1 用户表 (User)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | String (UUID) | 主键 |
| email | String | 邮箱（唯一） |
| phone | String | 手机号 |
| password | String | 加密密码 |
| hasModel | Boolean | 是否已创建数字模型 |
| createdAt | DateTime | 创建时间 |
| updatedAt | DateTime | 更新时间 |

### 3.2 数字模型表 (DigitalModel)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | String (UUID) | 主键 |
| userId | String | 关联用户 |
| type | Enum | photo / manual |
| photoUrl | String | 用户照片 URL |
| height | Float | 身高 (cm) |
| shoulderWidth | Float | 肩宽 (cm) |
| bust | Float | 胸围 (cm) |
| waist | Float | 腰围 (cm) |
| hip | Float | 臀围 (cm) |
| inseam | Float | 腿长/内缝长 (cm) |
| bodyType | Enum | slim / normal / athletic / plus |
| createdAt | DateTime | 创建时间 |
| updatedAt | DateTime | 更新时间 |

### 3.3 商品表 (Product)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | String (UUID) | 主键 |
| name | String | 商品名称 |
| category | Enum | tops / bottoms / dresses / outerwear |
| price | Float | 价格 |
| images | String[] | 商品图片列表 |
| sizes | String[] | 可选尺码 |
| colors | String[] | 可选颜色 |
| description | String | 商品描述 |
| tryOnImages | Json | 试穿效果图 { slim: [], normal: [], athletic: [], plus: [] } |
| createdAt | DateTime | 创建时间 |

### 3.4 试穿记录表 (TryOnRecord)

| 字段 | 类型 | 说明 |
|------|------|------|
| id | String (UUID) | 主键 |
| userId | String | 关联用户 |
| modelId | String | 关联数字模型 |
| productId | String | 关联商品 |
| size | String | 试穿尺码 |
| color | String | 试穿颜色 |
| tryOnImageUrl | String | 试穿效果图片 |
| createdAt | DateTime | 创建时间 |

---

## 4. 页面结构

| 路由 | 页面 | 说明 |
|------|------|------|
| `/` | 首页 | 展示商品、CTA 引导创建模型 |
| `/auth/login` | 登录页 | 邮箱 + 密码登录 |
| `/auth/register` | 注册页 | 邮箱注册 |
| `/onboarding` | 首次引导 | 选择创建模型方式 |
| `/model/create/photo` | 拍照创建 | 上传照片创建模型 |
| `/model/create/manual` | 手动创建 | 填写参数创建模型 |
| `/model/preview` | 模型预览 | 预览与微调模型 |
| `/shop` | 商品列表 | 分类浏览商品 |
| `/shop/[productId]` | 商品详情 | 商品信息 + 试穿入口 |
| `/tryon/[productId]` | 试穿结果 | 展示虚拟试穿效果 |
| `/profile` | 个人中心 | 账户信息 |
| `/profile/model` | 模型管理 | 查看/修改模型 |

---

## 5. 核心交互流程

### 5.1 用户注册登录
1. 用户输入邮箱和密码完成注册
2. 登录后系统判断用户是否已有数字模型
3. 无模型 → 跳转 onboarding 引导创建
4. 有模型 → 进入首页

### 5.2 创建数字模型 — 拍照方式
1. 用户上传正面照片 + 侧面照片
2. 系统解析照片提取身材数据（当前为 Mock，后续接 AI）
3. 生成 3D 人体轮廓预览
4. 用户可手动微调各项参数
5. 确认保存模型

### 5.3 创建数字模型 — 手动方式
1. 用户填写身高、体重、肩宽、三围、腿长
2. 系统自动计算体型分类
3. 生成 3D 人体轮廓预览
4. 确认保存模型

### 5.4 商品浏览与试穿
1. 首页/商品页展示商品列表，支持分类筛选
2. 点击商品进入详情页
3. 选择尺码和颜色后点击"试穿"
4. 基于用户体型从 Mock 数据匹配试穿效果图
5. 展示试穿结果页面

### 5.5 个人中心
1. 查看账户信息
2. 管理数字模型（修改参数/重新拍照）
3. 查看试穿历史记录

---

## 6. Mock 数据设计

### 6.1 测试账号
- 邮箱: `test@example.com`
- 密码: `test123456`

### 6.2 商品数据（内置 8 件）
- T 恤 (Tops) × 2
- 衬衫 (Tops) × 2
- 裤子 (Bottoms) × 2
- 裙子 (Dresses) × 2

### 6.3 试穿效果图
每个商品预置 4 种体型 × 2 张试穿图：
- slim (瘦)
- normal (标准)
- athletic (运动)
- plus (胖)

---

## 7. 组件库

### 7.1 布局组件
| 组件 | 说明 |
|------|------|
| `Header` | 导航栏：Logo、搜索、购物车、用户头像 |
| `Footer` | 底部链接和版权信息 |
| `Container` | 内容区域容器 |

### 7.2 业务组件
| 组件 | 说明 |
|------|------|
| `ProductCard` | 商品卡片：图片、名称、价格 |
| `ModelCreator` | 模型创建向导：步骤指示器 + 表单 |
| `BodyPreview` | 人体预览：显示用户身材轮廓 |
| `SizeSelector` | 尺码选择器：单选按钮组 |
| `ColorSelector` | 颜色选择器：色块选择 |
| `TryOnResult` | 试穿结果：效果图展示 |
| `ModelCard` | 模型卡片：显示已有模型信息 |
| `CategoryFilter` | 分类筛选：标签切换 |

### 7.3 表单组件
使用原生 HTML + Tailwind CSS 样式，统一设计语言。

---

## 8. 视觉风格

### 8.1 整体风格
简约现代 — 大量留白，柔和色调，重点突出衣服和模特效果

### 8.2 色彩系统
| 用途 | 色值 |
|------|------|
| 主色 | #1A1A1A (深灰) |
| 辅助色 | #6B7280 (中灰) |
| 强调色 | #2563EB (蓝) |
| 背景色 | #FFFFFF / #F9FAFB |
| 边框色 | #E5E7EB |
| 成功色 | #10B981 |
| 错误色 | #EF4444 |

### 8.3 字体
- 标题: Inter (700)
- 正文: Inter (400/500)
- 数字: Tabular nums

### 8.4 圆角与间距
- 卡片圆角: 12px
- 按钮圆角: 8px
- 输入框圆角: 6px
- 间距基准: 4px (Tailwind 默认)

---

## 9. 后续接入 Kolors AI

### 9.1 接入方式
当 Mock 数据验证完成后，接入 Kolors Virtual Try-On API：

1. 用户上传照片
2. 调用 Kolors API 进行人体关键点检测和身材数据提取
3. 获取试穿效果图
4. 替换 Mock 试穿结果

### 9.2 API 预留
所有 AI 相关调用封装在 `/lib/ai/` 目录下，接口设计为：
```typescript
interface TryOnResult {
  imageUrl: string;
  confidence: number;
}
```
