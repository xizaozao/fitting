'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

async function generateModelImage(userImage: string): Promise<string> {
  const response = await fetch('/api/model/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userImage }),
  })

  const result = await response.json()

  if (!response.ok) {
    throw new Error(result.error || '模型生成失败')
  }

  return result.imageUrl
}

export default function PhotoCreatePage() {
  const router = useRouter()
  const frontInputRef = useRef<HTMLInputElement>(null)
  const sideInputRef = useRef<HTMLInputElement>(null)

  const [frontImage, setFrontImage] = useState<string | null>(null)
  const [sideImage, setSideImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState('')

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'front' | 'side') => {
    const file = e.target.files?.[0]
    if (!file) return

    setError(null)

    const reader = new FileReader()
    reader.onload = (event) => {
      if (type === 'front') {
        setFrontImage(event.target?.result as string)
      } else {
        setSideImage(event.target?.result as string)
      }
    }
    reader.onerror = () => {
      setError('图片读取失败，请重试')
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = async () => {
    if (!frontImage || !sideImage) {
      setError('请上传两张照片')
      return
    }

    setLoading(true)
    setProgress('正在生成数字模型...')

    try {
      // 调用火山引擎 API 生成模型图片
      setProgress('AI 正在生成模型图片...')
      const modelImageUrl = await generateModelImage(frontImage)

      if (!modelImageUrl) {
        throw new Error('模型生成失败')
      }

      setProgress('模型生成完成')

      // Mock AI 识别，生成随机身材数据
      await new Promise((resolve) => setTimeout(resolve, 500))

      const mockMeasurements = {
        height: Number((170 + Math.random() * 10).toFixed(2)),
        shoulderWidth: Number((42 + Math.random() * 4).toFixed(2)),
        bust: Number((88 + Math.random() * 8).toFixed(2)),
        waist: Number((72 + Math.random() * 6).toFixed(2)),
        hip: Number((92 + Math.random() * 6).toFixed(2)),
        inseam: Number((75 + Math.random() * 5).toFixed(2)),
      }

      // 存储到 sessionStorage 供预览页使用
      sessionStorage.setItem('pendingModel', JSON.stringify({
        type: 'photo',
        frontImage,
        sideImage,
        modelImage: modelImageUrl,
        ...mockMeasurements,
      }))

      setLoading(false)
      router.push('/model/preview')
    } catch (err) {
      setError(err instanceof Error ? err.message : '模型生成失败，请重试')
      setLoading(false)
    }
  }

  return (
    <Container>
    <div className="py-8 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">拍照创建模型</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {/* Front Image */}
        <div>
          <h3 className="font-medium mb-3">正面照片</h3>
          <div
            className="relative bg-surface rounded-card border-2 border-dashed border-border cursor-pointer hover:border-accent transition-colors overflow-hidden"
            style={{ minHeight: '300px' }}
            onClick={() => frontInputRef.current?.click()}
          >
            {frontImage ? (
              <img src={frontImage} alt="正面" className="w-full h-auto max-h-[400px] object-contain" />
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-secondary">
                <span className="text-4xl mb-2">📷</span>
                <span>点击上传正面照</span>
                <span className="text-xs mt-2">建议上传全身照</span>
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
            className="relative bg-surface rounded-card border-2 border-dashed border-border cursor-pointer hover:border-accent transition-colors overflow-hidden"
            style={{ minHeight: '300px' }}
            onClick={() => sideInputRef.current?.click()}
          >
            {sideImage ? (
              <img src={sideImage} alt="侧面" className="w-full h-auto max-h-[400px] object-contain" />
            ) : (
              <div className="flex flex-col items-center justify-center py-12 text-secondary">
                <span className="text-4xl mb-2">📷</span>
                <span>点击上传侧面照</span>
                <span className="text-xs mt-2">建议上传全身照</span>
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

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
          {error}
        </div>
      )}

      {loading && (
        <div className="mb-6 p-4 bg-accent/10 rounded-card text-center">
          <p className="text-accent font-medium">{progress}</p>
          <p className="text-sm text-secondary mt-1">预计需要 10-20 秒</p>
        </div>
      )}

      <div className="flex gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          上一步
        </Button>
        <Button onClick={handleSubmit} disabled={loading || !frontImage || !sideImage} className="flex-1">
          {loading ? '生成中...' : '生成模型'}
        </Button>
      </div>
    </div>
    </Container>
  )
}