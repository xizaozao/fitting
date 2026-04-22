import { NextRequest, NextResponse } from 'next/server'

const VOLCANO_API_URL = 'https://ark.cn-beijing.volces.com/api/v3/images/generations'

export async function POST(request: NextRequest) {
  try {
    const { userImage } = await request.json()

    if (!userImage) {
      return NextResponse.json({ error: '缺少用户图片' }, { status: 400 })
    }

    const API_KEY = process.env.VOLCANO_API_KEY
    if (!API_KEY) {
      return NextResponse.json({ error: 'API Key not configured' }, { status: 500 })
    }

    const prompt = `Keep the persons face, identity, body shape and proportions exactly the same. Change the clothing to a white T-shirt and white shorts. High quality fashion photography, full body shot, professional lighting, person standing in front of white background.`

    const response = await fetch(VOLCANO_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'doubao-seedream-4-5-251128',
        prompt: prompt,
        image: [userImage],
        size: '2k',
        watermark: false,
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      return NextResponse.json({ error: `API error: ${response.status} - ${error}` }, { status: 500 })
    }

    const data = await response.json()
    const imageUrl = data.data?.[0]?.url || data.images?.[0]?.url

    if (!imageUrl) {
      return NextResponse.json({ error: 'Failed to get image URL' }, { status: 500 })
    }

    return NextResponse.json({ success: true, imageUrl })
  } catch (error) {
    console.error('Model generation error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : '模型生成失败' },
      { status: 500 }
    )
  }
}
