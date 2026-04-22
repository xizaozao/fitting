'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Input } from '@/components/ui/Input'
import { BodyPreview } from '@/components/features/BodyPreview'
import { calculateBodyType, bodyTypeLabels, BodyType } from '@/lib/mock/bodyTypes'

interface PendingModelData {
  type: 'photo' | 'manual'
  frontImage?: string
  sideImage?: string
  modelImage?: string
  height: string | number
  shoulderWidth: string | number
  bust: string | number
  waist: string | number
  hip: string | number
  inseam: string | number
}

export default function ModelPreviewPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [modelData, setModelData] = useState<PendingModelData | null>(null)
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

    let data: PendingModelData
    try {
      data = JSON.parse(stored)
    } catch {
      router.push('/onboarding')
      return
    }
    setModelData(data)

    if (data.type === 'manual') {
      setMeasurements({
        height: typeof data.height === 'string' ? parseFloat(data.height) || 170 : data.height || 170,
        shoulderWidth: typeof data.shoulderWidth === 'string' ? parseFloat(data.shoulderWidth) || 44 : data.shoulderWidth || 44,
        bust: typeof data.bust === 'string' ? parseFloat(data.bust) || 88 : data.bust || 88,
        waist: typeof data.waist === 'string' ? parseFloat(data.waist) || 72 : data.waist || 72,
        hip: typeof data.hip === 'string' ? parseFloat(data.hip) || 92 : data.hip || 92,
        inseam: typeof data.inseam === 'string' ? parseFloat(data.inseam) || 75 : data.inseam || 75,
      })
    } else {
      setMeasurements({
        height: typeof data.height === 'string' ? parseFloat(data.height) || 170 : data.height || 170,
        shoulderWidth: typeof data.shoulderWidth === 'string' ? parseFloat(data.shoulderWidth) || 44 : data.shoulderWidth || 44,
        bust: typeof data.bust === 'string' ? parseFloat(data.bust) || 88 : data.bust || 88,
        waist: typeof data.waist === 'string' ? parseFloat(data.waist) || 72 : data.waist || 72,
        hip: typeof data.hip === 'string' ? parseFloat(data.hip) || 92 : data.hip || 92,
        inseam: typeof data.inseam === 'string' ? parseFloat(data.inseam) || 75 : data.inseam || 75,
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
    setLoading(true)

    // 保存到 localStorage 持久化
    const savedModel = {
      type: modelData?.type || 'manual',
      measurements: measurements,
      frontImage: modelData?.frontImage || null,
      sideImage: modelData?.sideImage || null,
      modelImage: modelData?.modelImage || null,
    }
    localStorage.setItem('myModel', JSON.stringify(savedModel))

    // 实际应该调用 API 保存到数据库
    await new Promise((resolve) => setTimeout(resolve, 1000))

    sessionStorage.removeItem('pendingModel')
    setLoading(false)

    router.push('/profile/model?created=true')
  }

  if (!modelData) {
    return null
  }

  return (
    <Container>
    <div className="py-8">
      <h1 className="text-2xl font-bold mb-8">模型预览与微调</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Body Preview */}
        <div>
          <h2 className="font-medium mb-4">身材预览</h2>
          <BodyPreview measurements={measurements} bodyType={bodyType} modelImage={modelData?.modelImage} />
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
    </Container>
  )
}