'use client'

import { useSearchParams, useParams, useRouter } from 'next/navigation'
import { useState, useEffect, Suspense } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { mockProducts } from '@/lib/mock/products'
import { bodyTypeLabels, BodyType } from '@/lib/mock/bodyTypes'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

// 根据商品类别匹配合适的场景背景和自然姿势
function getSceneForCategory(category: string): string {
  const scenes: Record<string, string> = {
    tops: 'sunny urban street with modern architecture, casually walking with hands in pockets',
    bottoms: 'city park with trees and natural light, standing naturally with slight lean against a railing',
    dresses: 'seaside promenade with ocean view, walking gracefully with a gentle breeze',
    outerwear: 'forest path with autumn leaves, standing with arms relaxed at sides looking into the distance',
  }
  return scenes[category] || 'modern city street, natural standing pose with relaxed posture'
}

function TryOnContent() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const productId = params.productId as string
  const size = searchParams.get('size') || ''
  const color = searchParams.get('color') || ''

  const [loading, setLoading] = useState(true)
  const [generating, setGenerating] = useState(false)
  const [tryOnImageUrl, setTryOnImageUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [userImage, setUserImage] = useState<string | null>(null)

  const product = mockProducts.find((p) => p.id === productId)

  // 自动搭配逻辑：上衣配下装，下装配上衣
  const getMatchingProduct = (currentProduct: typeof product) => {
    if (!currentProduct) return null
    if (currentProduct.category === 'tops') {
      return mockProducts.find((p) => p.category === 'bottoms')
    }
    if (currentProduct.category === 'bottoms') {
      return mockProducts.find((p) => p.category === 'tops')
    }
    return null
  }

  const matchingProduct = getMatchingProduct(product)

  // 获取用户保存的模型图片
  useEffect(() => {
    const stored = localStorage.getItem('myModel')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        // 优先使用 AI 生成的模型图
        if (data.modelImage) {
          setUserImage(data.modelImage)
        } else if (data.frontImage) {
          setUserImage(data.frontImage)
        }
      } catch (e) {
        console.error('Failed to parse stored model:', e)
      }
    }
  }, [])

  // 生成试穿图片
  const generateTryOn = async () => {
    if (!userImage || !product) return

    setGenerating(true)
    setError(null)

    try {
      const response = await fetch('/api/tryon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userImage: userImage,
          productImage: product!.images[0],
          size: size,
          scene: getSceneForCategory(product!.category),
          extraImage: matchingProduct?.images[0],
          extraPrompt: matchingProduct
            ? product!.category === 'tops'
              ? `Also add ${matchingProduct.name} as pants. Keep consistent style.`
              : `Also add ${matchingProduct.name} as top. Keep consistent style.`
            : undefined,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || '生成失败')
      }

      setTryOnImageUrl(result.data.imageUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成失败')
    } finally {
      setGenerating(false)
      setLoading(false)
    }
  }

  // 初始加载时自动生成
  useEffect(() => {
    if (userImage && product && !tryOnImageUrl) {
      generateTryOn()
    } else if (!userImage) {
      setLoading(false)
    }
  }, [userImage, product])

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

  const handleAddToCart = () => {
    alert('商品已加入购物车')
  }

  const handleRegenerate = () => {
    generateTryOn()
  }

  return (
    <Container>
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-2">虚拟试穿</h1>
      <p className="text-secondary mb-8">
        商品：{product.name} | 尺码：{size} | 颜色：{color}
      </p>

      {loading || generating ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mb-4"></div>
          <p className="text-secondary">AI 正在生成试穿效果...</p>
          <p className="text-sm text-secondary mt-2">预计需要 10-30 秒</p>
        </div>
      ) : error ? (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-xl font-bold mb-2">生成失败</h2>
          <p className="text-secondary mb-6">{error}</p>
          <Button onClick={handleRegenerate}>重新生成</Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Try On Result */}
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-medium">试穿效果图</h2>
              <button
                onClick={handleRegenerate}
                className="text-sm text-accent hover:underline"
              >
                重新生成
              </button>
            </div>
            <div className="bg-surface rounded-card p-4">
              {tryOnImageUrl ? (
                <div className="relative bg-gray-100" style={{ minHeight: '400px' }}>
                  <img
                    src={tryOnImageUrl}
                    alt={`${product.name} 试穿效果`}
                    className="w-full h-auto max-h-[500px] object-contain rounded"
                  />
                </div>
              ) : userImage ? (
                <div className="relative bg-gray-100" style={{ minHeight: '400px' }}>
                  <img
                    src={userImage}
                    alt="您的照片"
                    className="w-full h-auto max-h-[500px] object-contain rounded"
                  />
                  <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                    <p className="text-white text-center px-4">
                      正在生成试穿效果...
                    </p>
                  </div>
                </div>
              ) : (
                <div className="aspect-[3/4] bg-gray-200 flex items-center justify-center rounded">
                  <div className="text-center">
                    <p className="text-secondary mb-4">暂无照片</p>
                    <Link href="/onboarding">
                      <Button size="sm">创建模型</Button>
                    </Link>
                  </div>
                </div>
              )}
            </div>
            <p className="text-sm text-secondary mt-4 text-center">
              AI 生成效果，仅供参考
            </p>
          </div>

          {/* Product Info */}
          <div>
            <h2 className="font-medium mb-4">商品信息</h2>
            <div className="bg-white rounded-card border border-border p-6">
              <div className="relative aspect-square mb-4">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover rounded"
                />
              </div>
              <h3 className="font-bold text-xl mb-2">{product.name}</h3>
              <p className="text-2xl text-accent font-bold mb-4">¥{product.price}</p>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-secondary">尺码</span>
                  <span>{size || '未选择'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">颜色</span>
                  <span>{color || '未选择'}</span>
                </div>
              </div>

              <div className="flex gap-4 mt-6">
                <Link href={`/shop/${product.id}`} className="flex-1">
                  <Button variant="outline" className="w-full">
                    返回详情
                  </Button>
                </Link>
                <Button className="flex-1" onClick={handleAddToCart}>
                  加入购物车
                </Button>
              </div>
            </div>

            {/* Tips */}
            <div className="mt-6 p-4 bg-accent/5 rounded-card">
              <h3 className="font-medium mb-2">试穿小贴士</h3>
              <ul className="text-sm text-secondary space-y-1">
                <li>• 不同体型呈现效果会有所不同</li>
                <li>• 实际试穿效果可能因面料、工艺等因素有所差异</li>
                <li>• 尺码选择可参考商品详情页的尺码表</li>
                <li>• 点击"重新生成"可获得不同的试穿效果</li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
    </Container>
  )
}

export default function TryOnPage() {
  return (
    <Suspense fallback={
      <div className="py-16 text-center">
        <p className="text-secondary">加载中...</p>
      </div>
    }>
      <TryOnContent />
    </Suspense>
  )
}
