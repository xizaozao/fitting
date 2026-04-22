import { NextRequest, NextResponse } from 'next/server'
import { generateTryOnImage } from '@/lib/volcano'

export async function POST(request: NextRequest) {
  try {
    const { userImage, productImage, size, extraImage, extraPrompt } = await request.json()

    if (!userImage || !productImage) {
      return NextResponse.json(
        { error: '缺少用户照片或商品图片' },
        { status: 400 }
      )
    }

    const result = await generateTryOnImage(userImage, productImage, size, extraImage, extraPrompt)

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
