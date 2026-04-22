'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function OnboardingPage() {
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