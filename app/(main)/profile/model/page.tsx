/*
 * @Author: 张朋伟 15038779532@163.com
 * @Date: 2026-04-22 20:40:17
 * @LastEditors: 张朋伟 15038779532@163.com
 * @LastEditTime: 2026-04-22 20:51:04
 * @FilePath: /fitting/app/(main)/profile/model/page.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { BodyPreview } from '@/components/features/BodyPreview'
import { bodyTypeLabels, calculateBodyType, BodyMeasurement } from '@/lib/mock/bodyTypes'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

interface StoredModel {
  type: 'photo' | 'manual'
  measurements: BodyMeasurement
  frontImage?: string
  sideImage?: string
  modelImage?: string
}

function ModelManagementContent() {
  const searchParams = useSearchParams()
  const justCreated = searchParams.get('created') === 'true'

  const [modelData, setModelData] = useState<StoredModel | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem('myModel')
    if (stored) {
      try {
        setModelData(JSON.parse(stored))
      } catch (e) {
        console.error('Failed to parse stored model:', e)
      }
    }
  }, [])

  const bodyType = modelData ? calculateBodyType(modelData.measurements) : 'normal'

  return (
    <Container>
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

      {!modelData ? (
        <div className="text-center py-12">
          <p className="text-secondary mb-6">暂无数字模型</p>
          <Link href="/onboarding">
            <Button>创建模型</Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Model Preview */}
          <div>
            <h2 className="font-medium mb-4">模型预览</h2>
            <BodyPreview measurements={modelData.measurements} bodyType={bodyType} modelImage={modelData.modelImage} />
          </div>

          {/* Model Details */}
          <div>
            <h2 className="font-medium mb-4">模型参数</h2>
            <div className="bg-white rounded-card border border-border p-6">
              <div className="space-y-4">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">创建方式</span>
                  <span>{modelData.type === 'photo' ? '拍照创建' : '手动填写'}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">体型分类</span>
                  <span>{bodyTypeLabels[bodyType]}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">身高</span>
                  <span>{modelData.measurements.height.toFixed(2)} cm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">肩宽</span>
                  <span>{modelData.measurements.shoulderWidth.toFixed(2)} cm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">胸围</span>
                  <span>{modelData.measurements.bust.toFixed(2)} cm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">腰围</span>
                  <span>{modelData.measurements.waist.toFixed(2)} cm</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-secondary">臀围</span>
                  <span>{modelData.measurements.hip.toFixed(2)} cm</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-secondary">腿长</span>
                  <span>{modelData.measurements.inseam.toFixed(2)} cm</span>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <Link href="/model/create/manual" className="flex-1">
                  <Button variant="outline" className="w-full">修改模型</Button>
                </Link>
                <Link href="/model/tryon" className="flex-1">
                  <Button className="w-full">虚拟试穿</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
    </Container>
  )
}

export default function ModelManagementPage() {
  return (
    <Suspense fallback={
      <Container>
        <div className="py-16 text-center">
          <p className="text-secondary">加载中...</p>
        </div>
      </Container>
    }>
      <ModelManagementContent />
    </Suspense>
  )
}
