'use client'

import Link from 'next/link'
import { useMockSession } from '@/components/providers/MockSessionProvider'
import { Container } from '@/components/ui/Container'

export default function ProfilePage() {
  const { user } = useMockSession() || { user: null }

  return (
    <Container>
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-8">个人中心</h1>

      <div className="bg-white rounded-card border border-border p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">账户信息</h2>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-secondary">邮箱</span>
            <span>{user?.email || 'demo@example.com'}</span>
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
    </Container>
  )
}
