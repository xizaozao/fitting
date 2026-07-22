'use client'

import { useState, useEffect } from 'react'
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
  const [error, setError] = useState<string | null>(null)

  // 加载已有模型数据
  useEffect(() => {
    const stored = localStorage.getItem('myModel')
    if (stored) {
      try {
        const data = JSON.parse(stored)
        if (data.measurements) {
          setFormData({
            height: String(data.measurements.height || ''),
            shoulderWidth: String(data.measurements.shoulderWidth || ''),
            bust: String(data.measurements.bust || ''),
            waist: String(data.measurements.waist || ''),
            hip: String(data.measurements.hip || ''),
            inseam: String(data.measurements.inseam || ''),
          })
        }
      } catch (e) {
        console.error('Failed to parse stored model:', e)
      }
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null)
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const handleSubmit = async () => {
    const hasEmpty = Object.values(formData).some((v) => !v)
    if (hasEmpty) {
      setError('请填写所有身材参数')
      return
    }

    // 检查是否有已生成的模型图片需要重新生成
    const stored = localStorage.getItem('myModel')
    let existingModelImage: string | null = null

    if (stored) {
      try {
        const data = JSON.parse(stored)
        existingModelImage = data.modelImage || null
      } catch (e) {
        console.error('Failed to parse stored model:', e)
      }
    }

    // 准备数据
    const modelData: {
      type: 'manual'
      measurements: { height: number; shoulderWidth: number; bust: number; waist: number; hip: number; inseam: number }
      modelImage?: string | null
    } = {
      type: 'manual',
      measurements: {
        height: Number(parseFloat(formData.height).toFixed(2)),
        shoulderWidth: Number(parseFloat(formData.shoulderWidth).toFixed(2)),
        bust: Number(parseFloat(formData.bust).toFixed(2)),
        waist: Number(parseFloat(formData.waist).toFixed(2)),
        hip: Number(parseFloat(formData.hip).toFixed(2)),
        inseam: Number(parseFloat(formData.inseam).toFixed(2)),
      },
    }

    // 如果有之前的模型图片，需要重新生成
    if (existingModelImage) {
      try {
        const response = await fetch('/api/model/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ userImage: existingModelImage }),
        })

        const result = await response.json()
        if (response.ok && result.imageUrl) {
          modelData.modelImage = result.imageUrl
        }
      } catch (e) {
        console.error('Failed to regenerate model:', e)
      }
    }

    // 存储到 sessionStorage 供预览页使用
    sessionStorage.setItem('pendingModel', JSON.stringify(modelData))

    router.push('/model/preview')
  }

  return (
    <Container>
    <div className="py-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-8">手动填写身材参数</h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <Input
          label="身高 (cm)"
          name="height"
          type="number"
          step="0.01"
          value={formData.height}
          onChange={handleChange}
          placeholder="170.00"
        />
        <Input
          label="肩宽 (cm)"
          name="shoulderWidth"
          type="number"
          step="0.01"
          value={formData.shoulderWidth}
          onChange={handleChange}
          placeholder="42.00"
        />
        <Input
          label="胸围 (cm)"
          name="bust"
          type="number"
          step="0.01"
          value={formData.bust}
          onChange={handleChange}
          placeholder="88.00"
        />
        <Input
          label="腰围 (cm)"
          name="waist"
          type="number"
          step="0.01"
          value={formData.waist}
          onChange={handleChange}
          placeholder="72.00"
        />
        <Input
          label="臀围 (cm)"
          name="hip"
          type="number"
          step="0.01"
          value={formData.hip}
          onChange={handleChange}
          placeholder="92.00"
        />
        <Input
          label="腿长/内缝长 (cm)"
          name="inseam"
          type="number"
          step="0.01"
          value={formData.inseam}
          onChange={handleChange}
          placeholder="75.00"
        />
      </div>

      <p className="text-sm text-secondary mb-6">
        * 请尽量准确填写，模型将基于这些数据生成试穿效果。
      </p>

      {error && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-md text-red-600 text-sm">
          {error}
        </div>
      )}

      <div className="flex gap-4">
        <Button variant="outline" onClick={() => router.back()}>
          上一步
        </Button>
        <Button onClick={handleSubmit} className="flex-1">
          下一步
        </Button>
      </div>
    </div>
    </Container>
  )
}