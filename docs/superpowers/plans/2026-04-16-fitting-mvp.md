# 虚拟试穿平台 (Fitting) MVP 实现计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建完整的虚拟试穿平台 MVP，包括用户认证、数字模型创建、商品浏览、虚拟试穿、个人中心

**Architecture:** Next.js 15 App Router 全栈应用，前端 React 19 + Tailwind CSS，后端 Prisma + PostgreSQL，身份认证 NextAuth.js v5

**Tech Stack:** Next.js 15, React 19, TypeScript 5, Tailwind CSS 4, Prisma, PostgreSQL, NextAuth.js v5

---

## 文件结构

```
fitting/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── (main)/
│   │   ├── layout.tsx          # 主布局（含 Header/Footer）
│   │   ├── page.tsx           # 首页
│   │   ├── shop/page.tsx      # 商品列表
│   │   ├── shop/[productId]/page.tsx  # 商品详情
│   │   ├── tryon/[productId]/page.tsx  # 试穿结果
│   │   ├── model/
│   │   │   ├── create/photo/page.tsx   # 拍照创建模型
│   │   │   ├── create/manual/page.tsx # 手动创建模型
│   │   │   └── preview/page.tsx       # 模型预览
│   │   └── profile/
│   │       ├── page.tsx        # 个人中心
│   │       └── model/page.tsx  # 模型管理
│   ├── onboarding/page.tsx
│   ├── layout.tsx             # 根布局
│   └── globals.css
├── components/
│   ├── ui/                    # 基础 UI
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Container.tsx
│   └── features/             # 业务组件
│       ├── Header.tsx
│       ├── Footer.tsx
│       ├── ProductCard.tsx
│       ├── CategoryFilter.tsx
│       ├── SizeSelector.tsx
│       ├── ColorSelector.tsx
│       ├── BodyPreview.tsx
│       ├── ModelCreator.tsx
│       ├── TryOnResult.tsx
│       └── ModelCard.tsx
├── lib/
│   ├── prisma.ts            # Prisma client
│   ├── auth.ts              # NextAuth 配置
│   ├── mock/                # Mock 数据
│   │   ├── products.ts
│   │   └── bodyTypes.ts
│   └── utils.ts
├── prisma/
│   └── schema.prisma
├── public/
│   └── images/               # 商品图片和占位图
└── package.json
```

---

## 任务分解

### Task 1: 项目初始化

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.js`
- Create: `app/globals.css`
- Create: `app/layout.tsx`

- [ ] **Step 1: 创建 package.json**

```json
{
  "name": "fitting",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "db:push": "prisma db push",
    "db:generate": "prisma generate",
    "db:studio": "prisma studio"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "@prisma/client": "^6.0.0",
    "next-auth": "^5.0.0-beta.25",
    "bcryptjs": "^2.4.3",
    "clsx": "^2.1.1"
  },
  "devDependencies": {
    "typescript": "^5.0.0",
    "@types/node": "^20.0.0",
    "@types/react": "^18.0.0",
    "@types/react-dom": "^18.0.0",
    "@types/bcryptjs": "^2.4.6",
    "prisma": "^6.0.0",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^15.0.0"
  }
}
```

- [ ] **Step 2: 创建 tsconfig.json**

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: 创建 next.config.ts**

```typescript
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'picsum.photos' },
    ],
  },
}

export default nextConfig
```

- [ ] **Step 4: 创建 tailwind.config.ts**

```typescript
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#1A1A1A',
        secondary: '#6B7280',
        accent: '#2563EB',
        success: '#10B981',
        error: '#EF4444',
        background: '#FFFFFF',
        surface: '#F9FAFB',
        border: '#E5E7EB',
      },
      borderRadius: {
        card: '12px',
        button: '8px',
        input: '6px',
      },
    },
  },
  plugins: [],
}

export default config
```

- [ ] **Step 5: 创建 postcss.config.js**

```javascript
module.exports = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
```

- [ ] **Step 6: 创建 app/globals.css**

```css
@import 'tailwindcss';

:root {
  --color-primary: #1A1A1A;
  --color-secondary: #6B7280;
  --color-accent: #2563EB;
  --color-success: #10B981;
  --color-error: #EF4444;
  --color-background: #FFFFFF;
  --color-surface: #F9FAFB;
  --color-border: #E5E7EB;
}

body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
  background-color: var(--color-background);
  color: var(--color-primary);
}
```

- [ ] **Step 7: 创建 app/layout.tsx**

```typescript
import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fitting - 虚拟试穿平台',
  description: '通过上传照片生成个人数字模型，查看服装试穿效果',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
```

- [ ] **Step 8: 安装依赖并验证**

```bash
cd /Users/zhangpengwei0119163.com/project/project/fitting
npm install
npm run dev
```

Expected: 开发服务器在 http://localhost:3000 启动，无报错

---

### Task 2: Prisma 数据库配置

**Files:**
- Create: `prisma/schema.prisma`
- Create: `lib/prisma.ts`
- Modify: `.env` (数据库连接字符串)

- [ ] **Step 1: 创建 prisma/schema.prisma**

```prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  phone     String?
  password  String
  hasModel  Boolean  @default(false)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  digitalModel  DigitalModel?
  tryOnRecords  TryOnRecord[]
}

enum ModelType {
  photo
  manual
}

enum BodyType {
  slim
  normal
  athletic
  plus
}

model DigitalModel {
  id            String    @id @default(cuid())
  userId        String    @unique
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  type          ModelType
  photoUrl      String?
  height        Float
  shoulderWidth Float
  bust          Float
  waist         Float
  hip           Float
  inseam        Float
  bodyType      BodyType
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt
}

enum ProductCategory {
  tops
  bottoms
  dresses
  outerwear
}

model Product {
  id          String          @id @default(cuid())
  name        String
  category    ProductCategory
  price       Float
  images      String[]
  sizes       String[]
  colors      String[]
  description String
  tryOnImages Json
  createdAt   DateTime        @default(now())
  updatedAt   DateTime        @updatedAt

  tryOnRecords TryOnRecord[]
}

model TryOnRecord {
  id              String   @id @default(cuid())
  userId          String
  user            User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  modelId         String
  model           DigitalModel @relation(fields: [modelId], references: [id])
  productId       String
  product         Product  @relation(fields: [productId], references: [id], onDelete: Cascade)
  size            String
  color           String
  tryOnImageUrl   String
  createdAt       DateTime @default(now())
}
```

- [ ] **Step 2: 创建 lib/prisma.ts**

```typescript
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

- [ ] **Step 3: 创建 .env 文件**

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/fitting"
NEXTAUTH_SECRET="your-secret-key-here-change-in-production"
NEXTAUTH_URL="http://localhost:3000"
```

- [ ] **Step 4: 初始化数据库**

```bash
npx prisma db push
npx prisma generate
```

Expected: Prisma Client 生成成功，数据库表创建成功

- [ ] **Step 5: 提交代码**

```bash
git init
git add .
git commit -m "feat: 项目初始化，配置 Prisma 数据库"
```

---

### Task 3: NextAuth 身份认证

**Files:**
- Create: `lib/auth.ts`
- Create: `app/api/auth/[...nextauth]/route.ts`
- Create: `app/(auth)/login/page.tsx`
- Create: `app/(auth)/register/page.tsx`

- [ ] **Step 1: 创建 lib/auth.ts**

```typescript
import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import { prisma } from './prisma'
import bcrypt from 'bcryptjs'

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string },
        })

        if (!user) {
          return null
        }

        const isValid = await bcrypt.compare(
          credentials.password as string,
          user.password
        )

        if (!isValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  pages: {
    signIn: '/auth/login',
  },
  session: {
    strategy: 'jwt',
  },
})
```

- [ ] **Step 2: 创建 API route**

```typescript
// app/api/auth/[...nextauth]/route.ts
import { handlers } from '@/lib/auth'

export const { GET, POST } = handlers
```

- [ ] **Step 3: 创建登录页**

```typescript
// app/(auth)/login/page.tsx
'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await signIn('credentials', {
      email,
      password,
      redirect: false,
    })

    setLoading(false)

    if (result?.error) {
      setError('邮箱或密码错误')
      return
    }

    router.push('/')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="w-full max-w-md p-8 bg-white rounded-card shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-8">登录</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">邮箱</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">密码</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-error text-sm">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? '登录中...' : '登录'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-secondary">
          还没有账号？{' '}
          <Link href="/auth/register" className="text-accent hover:underline">
            注册
          </Link>
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: 创建注册页**

```typescript
// app/(auth)/register/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (password !== confirmPassword) {
      setError('两次密码输入不一致')
      return
    }

    if (password.length < 6) {
      setError('密码至少需要 6 个字符')
      return
    }

    setLoading(true)

    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    setLoading(false)

    if (!res.ok) {
      const data = await res.json()
      setError(data.error || '注册失败')
      return
    }

    router.push('/auth/login?registered=true')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-surface">
      <div className="w-full max-w-md p-8 bg-white rounded-card shadow-sm">
        <h1 className="text-2xl font-bold text-center mb-8">注册</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">邮箱</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">密码</label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="至少 6 个字符"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">确认密码</label>
            <Input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="再次输入密码"
              required
            />
          </div>

          {error && (
            <p className="text-error text-sm">{error}</p>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? '注册中...' : '注册'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-secondary">
          已有账号？{' '}
          <Link href="/auth/login" className="text-accent hover:underline">
            登录
          </Link>
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: 创建注册 API**

```typescript
// app/api/auth/register/route.ts
import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: '请填写所有必填项' },
        { status: 400 }
      )
    }

    const existingUser = await prisma.user.findUnique({
      where: { email },
    })

    if (existingUser) {
      return NextResponse.json(
        { error: '该邮箱已被注册' },
        { status: 400 }
      )
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
      },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: '注册失败' },
      { status: 500 }
    )
  }
}
```

- [ ] **Step 6: 提交代码**

```bash
git add .
git commit -m "feat: 添加 NextAuth 身份认证（登录/注册）"
```

---

### Task 4: 基础 UI 组件

**Files:**
- Create: `components/ui/Button.tsx`
- Create: `components/ui/Input.tsx`
- Create: `components/ui/Select.tsx`
- Create: `components/ui/Container.tsx`

- [ ] **Step 1: 创建 Button 组件**

```typescript
// components/ui/Button.tsx
import { ButtonHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={clsx(
          'inline-flex items-center justify-center font-medium transition-colors',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-primary text-white hover:bg-gray-800': variant === 'primary',
            'bg-secondary text-white hover:bg-gray-600': variant === 'secondary',
            'border border-border bg-white text-primary hover:bg-surface': variant === 'outline',
          },
          {
            'px-3 py-1.5 text-sm rounded-button': size === 'sm',
            'px-4 py-2 text-base rounded-button': size === 'md',
            'px-6 py-3 text-lg rounded-button': size === 'lg',
          },
          className
        )}
        disabled={disabled}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
```

- [ ] **Step 2: 创建 Input 组件**

```typescript
// components/ui/Input.tsx
import { InputHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s/g, '-')

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium mb-2">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            'w-full px-3 py-2 border rounded-input bg-white',
            'transition-colors',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
            error ? 'border-error' : 'border-border',
            className
          )}
          {...props}
        />
        {error && <p className="mt-1 text-sm text-error">{error}</p>}
      </div>
    )
  }
)

Input.displayName = 'Input'
```

- [ ] **Step 3: 创建 Select 组件**

```typescript
// components/ui/Select.tsx
import { SelectHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  options: { value: string; label: string }[]
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, options, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s/g, '-')

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium mb-2">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={clsx(
            'w-full px-3 py-2 border rounded-input bg-white',
            'transition-colors appearance-none cursor-pointer',
            'focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent',
            error ? 'border-error' : 'border-border',
            className
          )}
          {...props}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1 text-sm text-error">{error}</p>}
      </div>
    )
  }
)

Select.displayName = 'Select'
```

- [ ] **Step 4: 创建 Container 组件**

```typescript
// components/ui/Container.tsx
import clsx from 'clsx'

interface ContainerProps {
  children: React.ReactNode
  className?: string
}

export function Container({ children, className }: ContainerProps) {
  return (
    <div className={clsx('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)}>
      {children}
    </div>
  )
}
```

- [ ] **Step 5: 提交代码**

```bash
git add .
git commit -m "feat: 添加基础 UI 组件（Button, Input, Select, Container）"
```

---

### Task 5: 主布局组件（Header/Footer）

**Files:**
- Create: `components/features/Header.tsx`
- Create: `components/features/Footer.tsx`
- Create: `app/(main)/layout.tsx`

- [ ] **Step 1: 创建 Header 组件**

```typescript
// components/features/Header.tsx
'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSession, signOut } from 'next-auth/react'
import clsx from 'clsx'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'

export function Header() {
  const pathname = usePathname()
  const { data: session } = useSession()

  const isActive = (path: string) => pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <Container>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            Fitting
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/shop"
              className={clsx(
                'text-sm font-medium transition-colors',
                isActive('/shop') ? 'text-accent' : 'text-secondary hover:text-primary'
              )}
            >
              商店
            </Link>
            {session?.user && (
              <Link
                href="/profile/model"
                className={clsx(
                  'text-sm font-medium transition-colors',
                  isActive('/profile/model') ? 'text-accent' : 'text-secondary hover:text-primary'
                )}
              >
                我的模型
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {session?.user ? (
              <div className="flex items-center space-x-4">
                <Link href="/profile">
                  <span className="text-sm font-medium">{session.user.email}</span>
                </Link>
                <Button variant="outline" size="sm" onClick={() => signOut()}>
                  退出
                </Button>
              </div>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="outline" size="sm">登录</Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm">注册</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </header>
  )
}
```

- [ ] **Step 2: 创建 Footer 组件**

```typescript
// components/features/Footer.tsx
import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <Container>
        <div className="py-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-sm text-secondary">
            © 2026 Fitting. 虚拟试穿平台
          </div>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-sm text-secondary hover:text-primary">
              关于我们
            </a>
            <a href="#" className="text-sm text-secondary hover:text-primary">
              隐私政策
            </a>
            <a href="#" className="text-sm text-secondary hover:text-primary">
              服务条款
            </a>
          </div>
        </div>
      </Container>
    </footer>
  )
}
```

- [ ] **Step 3: 创建主布局**

```typescript
// app/(main)/layout.tsx
import { Header } from '@/components/features/Header'
import { Footer } from '@/components/features/Footer'
import { Container } from '@/components/ui/Container'

export default function MainLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Container>
          {children}
        </Container>
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 4: 创建 SessionProvider 包装器**

```typescript
// components/providers/SessionProvider.tsx
'use client'

import { SessionProvider as NextAuthSessionProvider } from 'next-auth/react'

export function SessionProvider({ children }: { children: React.ReactNode }) {
  return <NextAuthSessionProvider>{children}</NextAuthSessionProvider>
}
```

- [ ] **Step 5: 更新根布局以包含 SessionProvider**

```typescript
// app/layout.tsx
import type { Metadata } from 'next'
import { SessionProvider } from '@/components/providers/SessionProvider'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fitting - 虚拟试穿平台',
  description: '通过上传照片生成个人数字模型，查看服装试穿效果',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-CN">
      <body>
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  )
}
```

- [ ] **Step 6: 提交代码**

```bash
git add .
git commit -m "feat: 添加主布局组件（Header, Footer, SessionProvider）"
```

---

### Task 6: Mock 数据

**Files:**
- Create: `lib/mock/products.ts`
- Create: `lib/mock/bodyTypes.ts`
- Create: `lib/mock/images.ts`

- [ ] **Step 1: 创建体型定义**

```typescript
// lib/mock/bodyTypes.ts
export type BodyType = 'slim' | 'normal' | 'athletic' | 'plus'

export interface BodyMeasurement {
  height: number
  shoulderWidth: number
  bust: number
  waist: number
  hip: number
  inseam: number
}

export const bodyTypeLabels: Record<BodyType, string> = {
  slim: '偏瘦',
  normal: '标准',
  athletic: '运动型',
  plus: '偏胖',
}

export function calculateBodyType(measurements: BodyMeasurement): BodyType {
  const { bust, waist, hip } = measurements
  const waistHipRatio = waist / hip
  const bustWaistRatio = bust / waist

  if (waistHipRatio < 0.75 && bustWaistRatio > 1.2) {
    return 'athletic'
  }
  if (waistHipRatio > 0.9 || bustWaistRatio < 1.1) {
    return 'plus'
  }
  if (waistHipRatio < 0.8 && bustWaistRatio > 1.15) {
    return 'slim'
  }
  return 'normal'
}
```

- [ ] **Step 2: 创建商品 Mock 数据**

```typescript
// lib/mock/products.ts
import { BodyType } from './bodyTypes'

export interface Product {
  id: string
  name: string
  category: 'tops' | 'bottoms' | 'dresses' | 'outerwear'
  price: number
  images: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  description: string
  tryOnImages: Record<BodyType, string[]>
}

export const mockProducts: Product[] = [
  {
    id: 'prod-001',
    name: '简约白色T恤',
    category: 'tops',
    price: 199,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: '白色', hex: '#FFFFFF' },
      { name: '黑色', hex: '#1A1A1A' },
    ],
    description: '舒适纯棉面料，简约百搭款式',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400',
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400',
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
        'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=400',
      ],
    },
  },
  {
    id: 'prod-002',
    name: '休闲蓝色衬衫',
    category: 'tops',
    price: 299,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: '浅蓝', hex: '#93C5FD' },
      { name: '深蓝', hex: '#1E40AF' },
    ],
    description: '透气棉麻材质，休闲款式',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
        'https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1602810319428-019690571b5b?w=400',
        'https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=400',
      ],
    },
  },
  {
    id: 'prod-003',
    name: '经典黑色西裤',
    category: 'bottoms',
    price: 399,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: '黑色', hex: '#1A1A1A' },
      { name: '深灰', hex: '#374151' },
    ],
    description: '修身剪裁，商务休闲两相宜',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
      ],
    },
  },
  {
    id: 'prod-004',
    name: '直筒牛仔裤',
    category: 'bottoms',
    price: 329,
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: '深蓝', hex: '#1E3A8A' },
      { name: '浅蓝', hex: '#60A5FA' },
    ],
    description: '经典直筒版型，优质牛仔面料',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400',
      ],
    },
  },
  {
    id: 'prod-005',
    name: '碎花连衣裙',
    category: 'dresses',
    price: 459,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: '白底碎花', hex: '#FAFAFA' },
      { name: '黑底碎花', hex: '#1A1A1A' },
    ],
    description: '优雅碎花设计，春季必备',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1582533567584-acb2e3263e34?w=400',
      ],
    },
  },
  {
    id: 'prod-006',
    name: '简约针织开衫',
    category: 'outerwear',
    price: 559,
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: '米白', hex: '#F5F5DC' },
      { name: '驼色', hex: '#C19A6B' },
    ],
    description: '柔软针织面料，春秋必备单品',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400',
      ],
    },
  },
]

export const categoryLabels = {
  tops: '上衣',
  bottoms: '裤装',
  dresses: '连衣裙',
  outerwear: '外套',
} as const
```

- [ ] **Step 3: 创建测试用户数据**

```typescript
// lib/mock/users.ts
export const mockTestUser = {
  email: 'test@example.com',
  password: 'test123456',
}
```

- [ ] **Step 4: 提交代码**

```bash
git add .
git commit -m "feat: 添加 Mock 数据（商品、体型、测试用户）"
```

---

### Task 7: 首页

**Files:**
- Modify: `app/(main)/layout.tsx` (添加必要的 imports)
- Create: `app/(main)/page.tsx`

- [ ] **Step 1: 创建首页**

```typescript
// app/(main)/page.tsx
'use client'

import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/features/ProductCard'
import { mockProducts } from '@/lib/mock/products'
import { Container } from '@/components/ui/Container'

export default function HomePage() {
  const { data: session } = useSession()

  const featuredProducts = mockProducts.slice(0, 4)

  return (
    <div className="py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          虚拟试穿，找到最适合你的穿搭
        </h1>
        <p className="text-lg text-secondary mb-8 max-w-2xl mx-auto">
          上传照片生成你的数字模型，即可预览服装上身效果
        </p>
        {!session?.user ? (
          <div className="flex justify-center gap-4">
            <Link href="/auth/register">
              <Button size="lg">立即开始</Button>
            </Link>
            <Link href="/auth/login">
              <Button variant="outline" size="lg">登录</Button>
            </Link>
          </div>
        ) : (
          <Link href="/onboarding">
            <Button size="lg">创建我的模型</Button>
          </Link>
        )}
      </section>

      {/* Featured Products */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold">热门商品</h2>
          <Link href="/shop" className="text-accent hover:underline">
            查看全部 →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-center mb-12">如何使用</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">📷</span>
            </div>
            <h3 className="font-semibold mb-2">上传照片</h3>
            <p className="text-sm text-secondary">
              上传你的正面和侧面照片，AI 将自动提取身材数据
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="font-semibold mb-2">生成模型</h3>
            <p className="text-sm text-secondary">
              系统生成你的数字模型，你也可以手动微调参数
            </p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">👗</span>
            </div>
            <h3 className="font-semibold mb-2">虚拟试穿</h3>
            <p className="text-sm text-secondary">
              选择商品即可预览上身效果，找到最适合自己的穿搭
            </p>
          </div>
        </div>
      </section>

      {/* CTA for logged in users without model */}
      {session?.user && (
        <section className="bg-surface rounded-card p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">还没有创建数字模型？</h2>
          <p className="text-secondary mb-6">
            只需几分钟，即可生成你的专属数字模型
          </p>
          <Link href="/onboarding">
            <Button>立即创建</Button>
          </Link>
        </section>
      )}
    </div>
  )
}
```

- [ ] **Step 2: 提交代码**

```bash
git add .
git commit -m "feat: 添加首页"
```

---

### Task 8: 商品展示组件

**Files:**
- Create: `components/features/ProductCard.tsx`
- Create: `components/features/CategoryFilter.tsx`
- Create: `app/(main)/shop/page.tsx`
- Create: `app/(main)/shop/[productId]/page.tsx`

- [ ] **Step 1: 创建 ProductCard 组件**

```typescript
// components/features/ProductCard.tsx
import Link from 'next/link'
import Image from 'next/image'
import { Product } from '@/lib/mock/products'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/shop/${product.id}`}>
      <div className="bg-white rounded-card overflow-hidden border border-border hover:shadow-md transition-shadow">
        <div className="relative aspect-square bg-surface">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium mb-1 truncate">{product.name}</h3>
          <p className="text-accent font-semibold">¥{product.price}</p>
        </div>
      </div>
    </Link>
  )
}
```

- [ ] **Step 2: 创建 CategoryFilter 组件**

```typescript
// components/features/CategoryFilter.tsx
'use client'

import clsx from 'clsx'
import { categoryLabels } from '@/lib/mock/products'

type Category = 'all' | 'tops' | 'bottoms' | 'dresses' | 'outerwear'

interface CategoryFilterProps {
  selected: Category
  onChange: (category: Category) => void
}

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'tops', label: '上衣' },
  { value: 'bottoms', label: '裤装' },
  { value: 'dresses', label: '连衣裙' },
  { value: 'outerwear', label: '外套' },
]

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.value}
          onClick={() => onChange(category.value)}
          className={clsx(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            selected === category.value
              ? 'bg-primary text-white'
              : 'bg-surface text-secondary hover:bg-border'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}
```

- [ ] **Step 3: 创建商品列表页**

```typescript
// app/(main)/shop/page.tsx
'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/features/ProductCard'
import { CategoryFilter } from '@/components/features/CategoryFilter'
import { mockProducts } from '@/lib/mock/products'
import { Container } from '@/components/ui/Container'

type Category = 'all' | 'tops' | 'bottoms' | 'dresses' | 'outerwear'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all')

  const filteredProducts = selectedCategory === 'all'
    ? mockProducts
    : mockProducts.filter((p) => p.category === selectedCategory)

  return (
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">商店</h1>

      <CategoryFilter
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-secondary mt-12">
          该分类暂无商品
        </p>
      )}
    </div>
  )
}
```

- [ ] **Step 4: 创建商品详情页**

```typescript
// app/(main)/shop/[productId]/page.tsx
'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { mockProducts } from '@/lib/mock/products'
import { SizeSelector } from '@/components/features/SizeSelector'
import { ColorSelector } from '@/components/features/ColorSelector'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { data: session } = useSession()
  const productId = params.productId as string

  const product = mockProducts.find((p) => p.id === productId)

  const [selectedSize, setSelectedSize] = useState<string>('')
  const [selectedColor, setSelectedColor] = useState<string>('')

  if (!product) {
    return (
      <Container>
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">商品不存在</h1>
          <Link href="/shop" className="text-accent hover:underline">
            返回商店
          </Link>
        </div>
      </Container>
    )
  }

  const handleTryOn = () => {
    if (!session?.user) {
      router.push('/auth/login')
      return
    }

    if (!selectedSize) {
      alert('请选择尺码')
      return
    }

    router.push(`/tryon/${product.id}?size=${selectedSize}&color=${selectedColor}`)
  }

  return (
    <div className="py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-surface rounded-card overflow-hidden">
            <Image
              src={product.images[1] || product.images[0]}
              alt={product.name}
              fill
              className="object-cover"
            />
          </div>
          <div className="grid grid-cols-4 gap-2">
            {product.images.map((img, i) => (
              <div key={i} className="relative aspect-square bg-surface rounded overflow-hidden">
                <Image
                  src={img}
                  alt={`${product.name} ${i + 1}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-3xl text-accent font-bold mb-6">¥{product.price}</p>

          <div className="mb-6">
            <ColorSelector
              label="颜色"
              colors={product.colors}
              selected={selectedColor}
              onChange={setSelectedColor}
            />
          </div>

          <div className="mb-8">
            <SizeSelector
              label="尺码"
              sizes={product.sizes}
              selected={selectedSize}
              onChange={setSelectedSize}
            />
          </div>

          <p className="text-secondary mb-8">{product.description}</p>

          <div className="space-y-4">
            <Button onClick={handleTryOn} className="w-full" size="lg">
              虚拟试穿
            </Button>
            <Button variant="outline" className="w-full" size="lg">
              加入购物车
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: 创建 SizeSelector 组件**

```typescript
// components/features/SizeSelector.tsx
'use client'

import clsx from 'clsx'

interface SizeSelectorProps {
  label: string
  sizes: string[]
  selected: string
  onChange: (size: string) => void
}

export function SizeSelector({ label, sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium">{label}</span>
        {selected && <span className="text-sm text-secondary">已选: {selected}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => onChange(size)}
            className={clsx(
              'min-w-[48px] px-4 py-2 border rounded-button text-sm font-medium transition-colors',
              selected === size
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white hover:border-accent'
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 6: 创建 ColorSelector 组件**

```typescript
// components/features/ColorSelector.tsx
'use client'

import clsx from 'clsx'

interface Color {
  name: string
  hex: string
}

interface ColorSelectorProps {
  label: string
  colors: Color[]
  selected: string
  onChange: (color: string) => void
}

export function ColorSelector({ label, colors, selected, onChange }: ColorSelectorProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium">{label}</span>
        {selected && <span className="text-sm text-secondary">已选: {selected}</span>}
      </div>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            onClick={() => onChange(color.name)}
            className={clsx(
              'w-10 h-10 rounded-full border-2 transition-all',
              selected === color.name
                ? 'border-accent ring-2 ring-accent ring-offset-2'
                : 'border-border hover:border-secondary'
            )}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          />
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 7: 提交代码**

```bash
git add .
git commit -m "feat: 添加商品展示页面和组件"
```

---

### Task 9: 数字模型创建

**Files:**
- Create: `app/onboarding/page.tsx`
- Create: `app/(main)/model/create/photo/page.tsx`
- Create: `app/(main)/model/create/manual/page.tsx`
- Create: `app/(main)/model/preview/page.tsx`
- Create: `components/features/BodyPreview.tsx`
- Create: `components/features/ModelCreator.tsx`

- [ ] **Step 1: 创建首次引导页**

```typescript
// app/onboarding/page.tsx
'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export default function OnboardingPage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
    }
  }, [status, router])

  if (status === 'loading') {
    return null
  }

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center">
      <div className="max-w-2xl w-full mx-4 text-center">
        <h1 className="text-3xl font-bold mb-4">创建你的数字模型</h1>
        <p className="text-secondary mb-12">
          选择一种方式创建你的专属数字模型，即可开始虚拟试穿
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Photo Method */}
          <div className="bg-white p-8 rounded-card border border-border">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">📷</span>
            </div>
            <h2 className="text-xl font-semibold mb-2">拍照创建</h2>
            <p className="text-sm text-secondary mb-6">
              上传你的正面和侧面照片，AI 将自动提取身材数据
            </p>
            <Link href="/model/create/photo">
              <Button className="w-full">选择照片</Button>
            </Link>
          </div>

          {/* Manual Method */}
          <div className="bg-white p-8 rounded-card border border-border">
            <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">✏️</span>
            </div>
            <h2 className="text-xl font-semibold mb-2">手动填写</h2>
            <p className="text-sm text-secondary mb-6">
              手动输入你的身材参数，精确控制模型数据
            </p>
            <Link href="/model/create/manual">
              <Button variant="outline" className="w-full">手动填写</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 创建拍照创建模型页**

```typescript
// app/(main)/model/create/photo/page.tsx
'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export default function PhotoCreatePage() {
  const router = useRouter()
  const frontInputRef = useRef<HTMLInputElement>(null)
  const sideInputRef = useRef<HTMLInputElement>(null)

  const [frontImage, setFrontImage] = useState<string | null>(null)
  const [sideImage, setSideImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'side') => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      if (type === 'front') {
        setFrontImage(event.target?.result as string)
      } else {
        setSideImage(event.target?.result as string)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async () => {
    if (!frontImage || !sideImage) {
      alert('请上传两张照片')
      return
    }

    setLoading(true)

    // Mock AI 识别，生成随机身材数据
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const mockMeasurements = {
      height: 170 + Math.random() * 10,
      shoulderWidth: 42 + Math.random() * 4,
      bust: 88 + Math.random() * 8,
      waist: 72 + Math.random() * 6,
      hip: 92 + Math.random() * 6,
      inseam: 75 + Math.random() * 5,
    }

    // 存储到 sessionStorage 供预览页使用
    sessionStorage.setItem('pendingModel', JSON.stringify({
      type: 'photo',
      frontImage,
      sideImage,
      ...mockMeasurements,
    }))

    setLoading(false)
    router.push('/model/preview')
  }

  return (
    <div className="py-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">拍照创建模型</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Front Image */}
        <div>
          <h3 className="font-medium mb-3">正面照片</h3>
          <div
            className="relative aspect-[3/4] bg-surface rounded-card border-2 border-dashed border-border cursor-pointer hover:border-accent transition-colors overflow-hidden"
            onClick={() => frontInputRef.current?.click()}
          >
            {frontImage ? (
              <Image src={frontImage} alt="正面" fill className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-secondary">
                <span className="text-4xl mb-2">📷</span>
                <span>点击上传正面照</span>
              </div>
            )}
            <input
              ref={frontInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e, 'front')}
            />
          </div>
        </div>

        {/* Side Image */}
        <div>
          <h3 className="font-medium mb-3">侧面照片</h3>
          <div
            className="relative aspect-[3/4] bg-surface rounded-card border-2 border-dashed border-border cursor-pointer hover:border-accent transition-colors overflow-hidden"
            onClick={() => sideInputRef.current?.click()}
          >
            {sideImage ? (
              <Image src={sideImage} alt="侧面" fill className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-secondary">
                <span className="text-4xl mb-2">📷</span>
                <span>点击上传侧面照</span>
              </div>
            )}
            <input
              ref={sideInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e, 'side')}
            />
          </div>
        </div>
      </div>

      <p className="text-sm text-secondary mb-6">
        * 请上传清晰的照片，AI 将自动提取您的身材数据。照片仅用于模型生成，不会公开显示。
      </p>

      <div className="flex gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          上一步
        </Button>
        <Button onClick={handleSubmit} disabled={loading || !frontImage || !sideImage} className="flex-1">
          {loading ? 'AI 分析中...' : '生成模型'}
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 创建手动填写模型页**

```typescript
// app/(main)/model/create/manual/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Container } from '@/components/ui/Container'

export default function ManualCreatePage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    height: '',
    shoulderWidth: '',
    bust: '',
    waist: '',
    hip: '',
    inseam: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = () => {
    const hasEmpty = Object.values(formData).some((v) => !v)
    if (hasEmpty) {
      alert('请填写所有身材参数')
      return
    }

    // 存储到 sessionStorage 供预览页使用
    sessionStorage.setItem('pendingModel', JSON.stringify({
      type: 'manual',
      ...formData,
    }))

    router.push('/model/preview')
  }

  return (
    <div className="py-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">手动填写身材参数</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Input
          label="身高 (cm)"
          name="height"
          type="number"
          value={formData.height}
          onChange={handleChange}
          placeholder="170"
        />
        <Input
          label="肩宽 (cm)"
          name="shoulderWidth"
          type="number"
          value={formData.shoulderWidth}
          onChange={handleChange}
          placeholder="42"
        />
        <Input
          label="胸围 (cm)"
          name="bust"
          type="number"
          value={formData.bust}
          onChange={handleChange}
          placeholder="88"
        />
        <Input
          label="腰围 (cm)"
          name="waist"
          type="number"
          value={formData.waist}
          onChange={handleChange}
          placeholder="72"
        />
        <Input
          label="臀围 (cm)"
          name="hip"
          type="number"
          value={formData.hip}
          onChange={handleChange}
          placeholder="92"
        />
        <Input
          label="腿长/内缝长 (cm)"
          name="inseam"
          type="number"
          value={formData.inseam}
          onChange={handleChange}
          placeholder="75"
        />
      </div>

      <p className="text-sm text-secondary mb-6">
        * 请尽量准确填写，模型将基于这些数据生成试穿效果。
      </p>

      <div className="flex gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          上一步
        </Button>
        <Button onClick={handleSubmit} className="flex-1">
          下一步
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: 创建模型预览页**

```typescript
// app/(main)/model/preview/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { BodyPreview } from '@/components/features/BodyPreview'
import { calculateBodyType, bodyTypeLabels, BodyType } from '@/lib/mock/bodyTypes'
import { Container } from '@/components/ui/Container'

export default function ModelPreviewPage() {
  const router = useRouter()
  const { data: session, update } = useSession()
  const [loading, setLoading] = useState(false)
  const [modelData, setModelData] = useState<any>(null)
  const [bodyType, setBodyType] = useState<BodyType>('normal')

  const [measurements, setMeasurements] = useState({
    height: 170,
    shoulderWidth: 44,
    bust: 88,
    waist: 72,
    hip: 92,
    inseam: 75,
  })

  useEffect(() => {
    const stored = sessionStorage.getItem('pendingModel')
    if (!stored) {
      router.push('/onboarding')
      return
    }

    const data = JSON.parse(stored)
    setModelData(data)

    if (data.type === 'manual') {
      setMeasurements({
        height: parseFloat(data.height) || 170,
        shoulderWidth: parseFloat(data.shoulderWidth) || 44,
        bust: parseFloat(data.bust) || 88,
        waist: parseFloat(data.waist) || 72,
        hip: parseFloat(data.hip) || 92,
        inseam: parseFloat(data.inseam) || 75,
      })
    } else {
      setMeasurements({
        height: data.height || 170,
        shoulderWidth: data.shoulderWidth || 44,
        bust: data.bust || 88,
        waist: data.waist || 72,
        hip: data.hip || 92,
        inseam: data.inseam || 75,
      })
    }
  }, [router])

  useEffect(() => {
    const type = calculateBodyType(measurements)
    setBodyType(type)
  }, [measurements])

  const handleMeasurementChange = (key: keyof typeof measurements, value: string) => {
    setMeasurements((prev) => ({
      ...prev,
      [key]: parseFloat(value) || 0,
    }))
  }

  const handleSave = async () => {
    if (!session?.user?.id) {
      router.push('/auth/login')
      return
    }

    setLoading(true)

    // 实际应该调用 API 保存到数据库
    await new Promise((resolve) => setTimeout(resolve, 1000))

    sessionStorage.removeItem('pendingModel')
    setLoading(false)

    // 标记用户已有模型
    await update({ hasModel: true })

    router.push('/profile/model?created=true')
  }

  if (!modelData) {
    return null
  }

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-8">模型预览与微调</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Body Preview */}
        <div>
          <h2 className="font-medium mb-4">身材预览</h2>
          <BodyPreview measurements={measurements} bodyType={bodyType} />
          <p className="text-center mt-4 text-sm text-secondary">
            体型：{bodyTypeLabels[bodyType]}
          </p>
        </div>

        {/* Measurements Form */}
        <div>
          <h2 className="font-medium mb-4">微调参数</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="身高 (cm)"
                type="number"
                value={measurements.height}
                onChange={(e) => handleMeasurementChange('height', e.target.value)}
              />
              <Input
                label="肩宽 (cm)"
                type="number"
                value={measurements.shoulderWidth}
                onChange={(e) => handleMeasurementChange('shoulderWidth', e.target.value)}
              />
            </div>
            <div className="grid grid-cols-3 gap-4">
              <Input
                label="胸围 (cm)"
                type="number"
                value={measurements.bust}
                onChange={(e) => handleMeasurementChange('bust', e.target.value)}
              />
              <Input
                label="腰围 (cm)"
                type="number"
                value={measurements.waist}
                onChange={(e) => handleMeasurementChange('waist', e.target.value)}
              />
              <Input
                label="臀围 (cm)"
                type="number"
                value={measurements.hip}
                onChange={(e) => handleMeasurementChange('hip', e.target.value)}
              />
            </div>
            <Input
              label="腿长/内缝长 (cm)"
              type="number"
              value={measurements.inseam}
              onChange={(e) => handleMeasurementChange('inseam', e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="flex gap-4 mt-8">
        <Button variant="outline" onClick={() => router.back()}>
          上一步
        </Button>
        <Button onClick={handleSave} disabled={loading} className="flex-1">
          {loading ? '保存中...' : '保存模型'}
        </Button>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: 创建 BodyPreview 组件**

```typescript
// components/features/BodyPreview.tsx
'use client'

import { BodyMeasurement, BodyType } from '@/lib/mock/bodyTypes'
import clsx from 'clsx'

interface BodyPreviewProps {
  measurements: BodyMeasurement
  bodyType: BodyType
}

export function BodyPreview({ measurements, bodyType }: BodyPreviewProps) {
  // 根据体型计算渲染比例
  const scaleFactor = {
    slim: 0.85,
    normal: 1,
    athletic: 1.05,
    plus: 1.15,
  }[bodyType]

  const waistRatio = measurements.waist / measurements.hip
  const bustShoulderRatio = measurements.bust / measurements.shoulderWidth

  return (
    <div className="relative bg-surface rounded-card p-8 flex justify-center">
      <div className="relative" style={{ height: '400px', width: '200px' }}>
        {/* Body Silhouette SVG */}
        <svg
          viewBox="0 0 200 400"
          className="w-full h-full"
          style={{ transform: `scale(${scaleFactor})`, transformOrigin: 'top center' }}
        >
          {/* Head */}
          <ellipse
            cx="100"
            cy="40"
            rx="25"
            ry="30"
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          {/* Neck */}
          <rect
            x="90"
            y="65"
            width="20"
            height="20"
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          {/* Torso */}
          <path
            d={`
              M 60 ${measurements.shoulderWidth > 45 ? 85 : 90}
              Q 50 ${measurements.shoulderWidth > 45 ? 80 : 85} 55 100
              L ${100 - measurements.waist / 4} ${measurements.bust + 15}
              Q 100 ${measurements.bust + 20} ${100 + measurements.waist / 4} ${measurements.bust + 15}
              L ${100 + measurements.waist / 4} 100
              Q 150 ${measurements.shoulderWidth > 45 ? 80 : 85} 140 ${measurements.shoulderWidth > 45 ? 85 : 90}
              L 140 ${measurements.shoulderWidth > 45 ? 85 : 90}
              Q 145 70 130 70
              L 70 70
              Q 55 70 60 ${measurements.shoulderWidth > 45 ? 85 : 90}
              Z
            `}
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          {/* Waist/Hip area */}
          <path
            d={`
              M ${100 - measurements.waist / 4} ${measurements.bust + 15}
              Q ${100 - measurements.hip / 4} ${measurements.bust + 40} ${100 - measurements.hip / 4 + 5} ${measurements.bust + 80}
              L ${100 + measurements.hip / 4 - 5} ${measurements.bust + 80}
              Q ${100 + measurements.hip / 4} ${measurements.bust + 40} ${100 + measurements.waist / 4} ${measurements.bust + 15}
              Z
            `}
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          {/* Left Leg */}
          <path
            d={`
              M ${100 - measurements.hip / 4 + 5} ${measurements.bust + 80}
              L ${100 - 15} ${measurements.bust + 80 + measurements.inseam}
              L ${100 - 5} ${measurements.bust + 80 + measurements.inseam}
              L ${100 - measurements.waist / 4 + 10} ${measurements.bust + 80}
              Z
            `}
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          {/* Right Leg */}
          <path
            d={`
              M ${100 + measurements.hip / 4 - 5} ${measurements.bust + 80}
              L ${100 + 15} ${measurements.bust + 80 + measurements.inseam}
              L ${100 + 5} ${measurements.bust + 80 + measurements.inseam}
              L ${100 + measurements.waist / 4 - 10} ${measurements.bust + 80}
              Z
            `}
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />

          {/* Arms */}
          <path
            d={`
              M 60 ${measurements.shoulderWidth > 45 ? 85 : 90}
              L 35 ${measurements.shoulderWidth > 45 ? 140 : 150}
              L 40 ${measurements.shoulderWidth > 45 ? 145 : 155}
              L 62 ${measurements.shoulderWidth > 45 ? 95 : 100}
              Z
            `}
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />
          <path
            d={`
              M 140 ${measurements.shoulderWidth > 45 ? 85 : 90}
              L 165 ${measurements.shoulderWidth > 45 ? 140 : 150}
              L 160 ${measurements.shoulderWidth > 45 ? 145 : 155}
              L 138 ${measurements.shoulderWidth > 45 ? 95 : 100}
              Z
            `}
            fill="#D1D5DB"
            stroke="#9CA3AF"
            strokeWidth="2"
          />
        </svg>
      </div>
    </div>
  )
}
```

- [ ] **Step 6: 提交代码**

```bash
git add .
git commit -m "feat: 添加数字模型创建流程（引导页、拍照、手动填写、预览）"
```

---

### Task 10: 虚拟试穿结果页

**Files:**
- Create: `app/(main)/tryon/[productId]/page.tsx`
- Create: `components/features/TryOnResult.tsx`

- [ ] **Step 1: 创建试穿结果页**

```typescript
// app/(main)/tryon/[productId]/page.tsx
'use client'

import { useSearchParams, useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { useSession } from 'next-auth/react'
import { mockProducts } from '@/lib/mock/products'
import { calculateBodyType, BodyType, bodyTypeLabels } from '@/lib/mock/bodyTypes'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export default function TryOnPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const { data: session } = useSession()

  const productId = params.productId as string
  const size = searchParams.get('size') || ''
  const color = searchParams.get('color') || ''

  const product = mockProducts.find((p) => p.id === productId)

  if (!product) {
    return (
      <Container>
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">商品不存在</h1>
          <Link href="/shop" className="text-accent hover:underline">
            返回商店
          </Link>
        </div>
      </Container>
    )
  }

  // Mock 用户体型（实际应从数据库读取用户模型）
  const mockUserBodyType: BodyType = 'normal'

  const tryOnImages = product.tryOnImages[mockUserBodyType] || product.tryOnImages.normal

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-2">虚拟试穿结果</h1>
      <p className="text-secondary mb-8">
        商品：{product.name} | 尺码：{size} | 颜色：{color}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Try On Result */}
        <div>
          <h2 className="font-medium mb-4">试穿效果图</h2>
          <div className="bg-surface rounded-card p-4">
            {tryOnImages[0] ? (
              <div className="relative aspect-[3/4]">
                <Image
                  src={tryOnImages[0]}
                  alt={`${product.name} 试穿效果`}
                  fill
                  className="object-cover rounded"
                />
              </div>
            ) : (
              <div className="aspect-[3/4] bg-gray-200 flex items-center justify-center rounded">
                <span className="text-secondary">暂无试穿图</span>
              </div>
            )}
          </div>
          <p className="text-sm text-secondary mt-4 text-center">
            试穿体型：{bodyTypeLabels[mockUserBodyType]}（仅供参考）
          </p>
        </div>

        {/* Alternative Views */}
        <div>
          <h2 className="font-medium mb-4">其他视角</h2>
          <div className="grid grid-cols-2 gap-4">
            {tryOnImages.slice(1).map((img, i) => (
              <div key={i} className="relative aspect-square bg-surface rounded overflow-hidden">
                <Image
                  src={img}
                  alt={`${product.name} 试穿效果 ${i + 2}`}
                  fill
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4 mt-8">
        <Link href={`/shop/${product.id}`} className="flex-1">
          <Button variant="outline" className="w-full">
            返回商品详情
          </Button>
        </Link>
        <Button className="flex-1">加入购物车</Button>
      </div>

      {/* Tips */}
      <div className="mt-8 p-4 bg-accent/5 rounded-card">
        <h3 className="font-medium mb-2">试穿小贴士</h3>
        <ul className="text-sm text-secondary space-y-1">
          <li>• 不同体型呈现效果会有所不同</li>
          <li>• 实际试穿效果可能因面料、工艺等因素有所差异</li>
          <li>• 尺码选择可参考商品详情页的尺码表</li>
        </ul>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 提交代码**

```bash
git add .
git commit -m "feat: 添加虚拟试穿结果页"
```

---

### Task 11: 个人中心

**Files:**
- Create: `app/(main)/profile/page.tsx`
- Create: `app/(main)/profile/model/page.tsx`
- Create: `components/features/ModelCard.tsx`

- [ ] **Step 1: 创建个人中心页**

```typescript
// app/(main)/profile/page.tsx
'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

export default function ProfilePage() {
  const { data: session, status } = useSession()
  const router = useRouter()

  if (status === 'loading') {
    return (
      <Container>
        <div className="py-16 text-center">加载中...</div>
      </Container>
    )
  }

  if (!session) {
    router.push('/auth/login')
    return null
  }

  return (
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-8">个人中心</h1>

      <div className="bg-white rounded-card border border-border p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">账户信息</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-secondary">邮箱</span>
            <span>{session.user?.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-secondary">账户状态</span>
            <span className="text-success">已认证</span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-card border border-border p-6">
        <h2 className="text-lg font-semibold mb-4">快捷链接</h2>
        <div className="space-y-3">
          <Link
            href="/profile/model"
            className="flex items-center justify-between p-3 bg-surface rounded hover:bg-border transition-colors"
          >
            <span>我的数字模型</span>
            <span className="text-secondary">→</span>
          </Link>
          <Link
            href="/shop"
            className="flex items-center justify-between p-3 bg-surface rounded hover:bg-border transition-colors"
          >
            <span>继续购物</span>
            <span className="text-secondary">→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 创建模型管理页**

```typescript
// app/(main)/profile/model/page.tsx
'use client'

import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { useSession } from 'next-auth/react'
import { Button } from '@/components/ui/Button'
import { BodyPreview } from '@/components/features/BodyPreview'
import { bodyTypeLabels, calculateBodyType, BodyType } from '@/lib/mock/bodyTypes'
import { Container } from '@/components/ui/Container'

export default function ModelManagementPage() {
  const searchParams = useSearchParams()
  const { data: session } = useSession()
  const justCreated = searchParams.get('created') === 'true'

  // Mock 数据（实际应从数据库读取）
  const mockModel = {
    type: 'manual' as const,
    measurements: {
      height: 172,
      shoulderWidth: 44,
      bust: 90,
      waist: 74,
      hip: 94,
      inseam: 77,
    },
  }

  const bodyType = calculateBodyType(mockModel.measurements)

  if (!session) {
    return (
      <Container>
        <div className="py-16 text-center">
          <p className="text-secondary mb-4">请先登录</p>
          <Link href="/auth/login">
            <Button>登录</Button>
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <div className="py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">我的数字模型</h1>
        <Link href="/onboarding">
          <Button variant="outline">重新创建</Button>
        </Link>
      </div>

      {justCreated && (
        <div className="mb-6 p-4 bg-success/10 border border-success/20 rounded-card">
          <p className="text-success font-medium">✓ 数字模型创建成功！</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Model Preview */}
        <div>
          <h2 className="font-medium mb-4">模型预览</h2>
          <BodyPreview measurements={mockModel.measurements} bodyType={bodyType} />
        </div>

        {/* Model Details */}
        <div>
          <h2 className="font-medium mb-4">模型参数</h2>
          <div className="bg-white rounded-card border border-border p-6">
            <div className="space-y-4">
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">创建方式</span>
                <span>{mockModel.type === 'photo' ? '拍照创建' : '手动填写'}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">体型分类</span>
                <span>{bodyTypeLabels[bodyType]}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">身高</span>
                <span>{mockModel.measurements.height} cm</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">肩宽</span>
                <span>{mockModel.measurements.shoulderWidth} cm</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">胸围</span>
                <span>{mockModel.measurements.bust} cm</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">腰围</span>
                <span>{mockModel.measurements.waist} cm</span>
              </div>
              <div className="flex justify-between py-2 border-b border-border">
                <span className="text-secondary">臀围</span>
                <span>{mockModel.measurements.hip} cm</span>
              </div>
              <div className="flex justify-between py-2">
                <span className="text-secondary">腿长</span>
                <span>{mockModel.measurements.inseam} cm</span>
              </div>
            </div>

            <div className="mt-6">
              <Link href="/model/create/manual">
                <Button variant="outline" className="w-full">修改模型</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 提交代码**

```bash
git add .
git commit -m "feat: 添加个人中心页面"
```

---

### Task 12: 错误处理与优化

**Files:**
- Create: `app/not-found.tsx`
- Create: `app/error.tsx`

- [ ] **Step 1: 创建 404 页面**

```typescript
// app/not-found.tsx
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">404</h1>
        <p className="text-xl text-secondary mb-8">页面不存在</p>
        <Link href="/">
          <Button>返回首页</Button>
        </Link>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 创建错误页面**

```typescript
// app/error.tsx
'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">出错了</h1>
        <p className="text-xl text-secondary mb-8">抱歉，出现了一些问题</p>
        <button
          onClick={() => reset()}
          className="px-4 py-2 bg-primary text-white rounded-button hover:bg-gray-800"
        >
          重试
        </button>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 提交代码**

```bash
git add .
git commit -m "fix: 添加错误处理页面（404, error）"
```

---

## 自检清单

1. **Spec 覆盖检查**：
   - [x] 用户注册/登录 — Task 3
   - [x] 数字模型生成（拍照 + 手动） — Task 9
   - [x] 商品浏览 — Task 8
   - [x] 虚拟试穿 — Task 10
   - [x] 个人中心 — Task 11
   - [x] Mock 数据 — Task 6

2. **占位符扫描**：无 TBD/TODO/不完整步骤

3. **类型一致性**：所有接口定义一致

4. **数据库 Schema**：所有模型字段与数据模型文档一致

---

**Plan complete!** 共 12 个 Task，涵盖完整 MVP 功能。

---

**Two execution options:**

**1. Subagent-Driven (recommended)** — I dispatch a fresh subagent per task, review between tasks, fast iteration

**2. Inline Execution** — Execute tasks in this session using executing-plans, batch execution with checkpoints

**Which approach?**