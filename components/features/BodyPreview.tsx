'use client'

import { BodyMeasurement, BodyType } from '@/lib/mock/bodyTypes'

interface BodyPreviewProps {
  measurements: BodyMeasurement
  bodyType: BodyType
  modelImage?: string | null
}

export function BodyPreview({ measurements, bodyType, modelImage }: BodyPreviewProps) {
  const scaleFactor = {
    slim: 0.85,
    normal: 1,
    athletic: 1.05,
    plus: 1.15,
  }[bodyType]

  return (
    <div className="bg-surface rounded-card p-8 flex items-center justify-center" style={{ minHeight: '400px' }}>
      <div className="flex items-center justify-center w-full" style={{ maxWidth: '280px' }}>
        {modelImage ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={modelImage}
            alt="数字模型"
            className="w-full h-auto object-contain rounded"
          />
        ) : (
          <svg
            viewBox="0 0 200 400"
            className="w-full"
            style={{ maxHeight: '400px', transform: `scale(${scaleFactor})`, transformOrigin: 'top center' }}
          >
            {/* Head */}
            <ellipse cx="100" cy="40" rx="25" ry="30" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
            {/* Neck */}
            <rect x="90" y="65" width="20" height="20" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
            {/* Body */}
            <path
              d="M 60 90 Q 50 85 55 100 L 75 180 Q 100 185 125 180 L 145 100 Q 150 85 140 90 L 130 70 Q 100 65 70 70 Z"
              fill="#D1D5DB"
              stroke="#9CA3AF"
              strokeWidth="2"
            />
            {/* Arms */}
            <path d="M 60 90 L 35 150 L 40 155 L 65 100 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
            <path d="M 140 90 L 165 150 L 160 155 L 135 100 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
            {/* Legs */}
            <path d="M 75 180 L 70 320 L 80 320 L 90 180 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
            <path d="M 110 180 L 120 320 L 130 320 L 125 180 Z" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="2" />
          </svg>
        )}
      </div>
    </div>
  )
}