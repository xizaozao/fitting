import { NextRequest, NextResponse } from 'next/server'
import { generateTryOnImage } from '@/lib/volcano'

export async function POST(request: NextRequest) {
  try {
    const { userImage, productImage, size, extraImage, extraPrompt, scene } = await request.json()

    if (!userImage || !productImage) {
      return NextResponse.json(
        { error: '缺少用户照片或商品图片' },
        { status: 400 }
      )
    }

    const result = await generateTryOnImage(userImage, productImage, size, extraImage, extraPrompt, scene)

    // 尝试代理图片，避免 TOS 外链无法访问
    if (result.imageUrl && !result.imageUrl.startsWith('data:')) {
      try {
        const imageRes = await fetch(result.imageUrl, { signal: AbortSignal.timeout(10000) })
        if (imageRes.ok) {
          const blob = await imageRes.blob()
          const buffer = Buffer.from(await blob.arrayBuffer())
          const base64 = buffer.toString('base64')
          const mime = blob.type || 'image/jpeg'
          result.imageUrl = `data:${mime};base64,${base64}`
        }
      } catch {
        console.warn('Failed to proxy try-on image from TOS, using original URL')
      }
    }

    return NextResponse.json({
      success: true,
      data: result,
    })
  } catch (error) {
    console.error('Try-on API error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '试穿生成失败' },
      { status: 500 }
    )
  }
}
