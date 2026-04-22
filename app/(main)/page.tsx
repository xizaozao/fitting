/*
 * @Author: 张朋伟 15038779532@163.com
 * @Date: 2026-04-22 20:39:10
 * @LastEditors: 张朋伟 15038779532@163.com
 * @LastEditTime: 2026-04-22 20:44:20
 * @FilePath: /fitting/app/(main)/page.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/features/ProductCard'
import { Container } from '@/components/ui/Container'
import { mockProducts } from '@/lib/mock/products'

export default function HomePage() {
  const featuredProducts = mockProducts.slice(0, 4)

  return (
    <Container>
    <div className="py-12">
      {/* Hero Section */}
      <section className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          虚拟试穿，找到最适合你的穿搭
        </h1>
        <p className="text-lg text-secondary mb-8 max-w-2xl mx-auto">
          上传照片生成你的数字模型，即可预览服装上身效果
        </p>
        <Link href="/onboarding">
          <Button size="lg">创建我的模型</Button>
        </Link>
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

      {/* CTA for logged in users */}
      <section className="bg-surface rounded-card p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">还没有创建数字模型？</h2>
          <p className="text-secondary mb-6">
            只需几分钟，即可生成你的专属数字模型
          </p>
          <Link href="/onboarding">
            <Button>立即创建</Button>
          </Link>
        </section>
    </div>
    </Container>
  )
}