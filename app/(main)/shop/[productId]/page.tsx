'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Image from 'next/image'
import { mockProducts } from '@/lib/mock/products'
import { SizeSelector } from '@/components/features/SizeSelector'
import { ColorSelector } from '@/components/features/ColorSelector'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import Link from 'next/link'

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const productId = params.productId as string

  const product = mockProducts.find((p) => p.id === productId)

  const defaultSize = product?.sizes[0] || ''
  const defaultColor = product?.colors[0]?.name || ''

  const [selectedSize, setSelectedSize] = useState<string>(defaultSize)
  const [selectedColor, setSelectedColor] = useState<string>(defaultColor)
  const [error, setError] = useState('')

  if (!product) {
    return (
      <div className="py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">商品不存在</h1>
        <Link href="/shop" className="text-accent hover:underline">
          返回商店
        </Link>
      </div>
    )
  }

  const handleTryOn = () => {
    if (!selectedSize) {
      setError('请选择尺码')
      return
    }

    setError('')

    router.push(`/tryon/${product.id}?size=${selectedSize}&color=${selectedColor}`)
  }

  return (
    <Container>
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
            {error && <p className="text-red-500 text-sm mb-2">{error}</p>}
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
    </Container>
  )
}