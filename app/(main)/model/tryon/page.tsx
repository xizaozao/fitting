'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { SizeSelector } from '@/components/features/SizeSelector'

export default function TryOnPage() {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [clothingImage, setClothingImage] = useState<string | null>(null)
  const [modelImage, setModelImage] = useState<string | null>(null)
  const [selectedSize, setSelectedSize] = useState<string>('M')
  const [tryOnImageUrl, setTryOnImageUrl] = useState<string | null>(null)
  const [generating, setGenerating] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 加载模型图片
  useEffect(() => {
    const stored = localStorage.getItem('myModel')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        if (data.modelImage) {
          setModelImage(data.modelImage)
        }
      } catch (e) {
        console.error('Failed to parse stored model:', e)
      }
    }
    setLoading(false)
  }, [])

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)
    setTryOnImageUrl(null)

    const reader = new FileReader()
    reader.onload = (event) => {
      setClothingImage(event.target?.result as string)
    }
    reader.readAsDataURL(file)
  }

  const handleGenerate = async () => {
    if (!modelImage || !clothingImage) {
      setError('请上传衣服图片')
      return
    }

    setGenerating(true)
    setError(null)

    try {
      const response = await fetch('/api/tryon', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userImage: modelImage,
          productImage: clothingImage,
          size: selectedSize,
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
    }
  }

  if (loading) {
    return (
      <Container>
        <div className="py-16 text-center">
          <p className="text-secondary">加载中...</p>
        </div>
      </Container>
    )
  }

  if (!modelImage) {
    return (
      <Container>
        <div className="py-16 text-center">
          <h1 className="text-2xl font-bold mb-4">暂无数字模型</h1>
          <p className="text-secondary mb-6">请先创建数字模型</p>
          <Link href="/onboarding">
            <Button>创建模型</Button>
          </Link>
        </div>
      </Container>
    )
  }

  return (
    <Container>
      <div className="py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">虚拟试穿</h1>
          <Link href="/profile/model">
            <Button variant="outline">返回</Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Model & Result */}
          <div>
            <h2 className="font-medium mb-4">试穿效果</h2>
            <div className="bg-surface rounded-card p-4">
              <div className="relative aspect-[3/4] bg-white rounded overflow-hidden" style={{ minHeight: '400px' }}>
                {tryOnImageUrl ? (
                  <img src={tryOnImageUrl} alt="试穿效果" className="w-full h-full object-contain" />
                ) : modelImage ? (
                  <img src={modelImage} alt="数字模型" className="w-full h-full object-contain" />
                ) : (
                  <div className="flex items-center justify-center h-full text-secondary">
                    暂无模型图片
                  </div>
                )}
              </div>
              {tryOnImageUrl && (
                <p className="text-sm text-secondary text-center mt-2">AI 生成效果，仅供参考</p>
              )}
            </div>

            {error && (
              <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
                {error}
              </div>
            )}
          </div>

          {/* Right: Settings */}
          <div>
            <h2 className="font-medium mb-4">设置</h2>
            <div className="bg-white rounded-card border border-border p-6">

              {/* Clothing Image Upload */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">衣服图片</h3>
                <div
                  className="relative bg-surface rounded-card border-2 border-dashed border-border cursor-pointer hover:border-accent transition-colors overflow-hidden"
                  style={{ minHeight: '200px' }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  {clothingImage ? (
                    <img src={clothingImage} alt="衣服" className="w-full h-auto max-h-[300px] object-contain" />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-48 text-secondary">
                      <span className="text-4xl mb-2">👕</span>
                      <span>点击上传衣服图片</span>
                      <span className="text-xs mt-2">支持 JPG、PNG 格式</span>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
              </div>

              {/* Size Selector */}
              <div className="mb-6">
                <SizeSelector
                  label="尺码"
                  sizes={['XS', 'S', 'M', 'L', 'XL', 'XXL']}
                  selected={selectedSize}
                  onChange={setSelectedSize}
                />
              </div>

              {/* Generate Button */}
              <div className="mt-6 mb-6 flex gap-4">
                <Button onClick={handleGenerate} disabled={generating || !clothingImage} className="flex-1">
                  {generating ? '生成中...' : '生成试穿'}
                </Button>
                <Button variant="outline" onClick={() => setTryOnImageUrl(null)} className="flex-1">
                  重新上传
                </Button>
              </div>

              {/* Tips */}
              <div className="p-4 bg-accent/5 rounded-card">
                <h3 className="font-medium mb-2">试穿小贴士</h3>
                <ul className="text-sm text-secondary space-y-1">
                  <li>• 上传清晰的衣服图片效果更好</li>
                  <li>• 不同体型呈现效果会有所不同</li>
                  <li>• 尺码选择仅供参考</li>
                  <li>• 点击"生成试穿"可获得不同的效果</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
