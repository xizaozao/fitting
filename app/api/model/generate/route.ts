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

    const prompt = `Keep the person's face, identity, body shape and proportions exactly the same. Change the clothing to a white T-shirt and white shorts. The person should be perfectly centered in the image frame, standing upright facing forward, full body visible from head to toe. High quality fashion photography, professional lighting, clean white studio background, centered composition, photorealistic.`

    // 先尝试请求 b64_json 格式，避免 TOS 外链无法访问
    const response = await fetch(VOLCANO_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'doubao-seedream-4-0-250828',
        prompt: prompt,
        image: [userImage],
        size: '2k',
        watermark: false,
        response_format: 'b64_json',
      }),
    })

    if (!response.ok) {
      const error = await response.text()
      return NextResponse.json({ error: `API error: ${response.status} - ${error}` }, { status: 500 })
    }

    const data = await response.json()

    // 优先使用 b64_json 返回内联数据
    const b64Json = data.data?.[0]?.b64_json
    if (b64Json) {
      return NextResponse.json({ success: true, imageUrl: `data:image/jpeg;base64,${b64Json}` })
    }

    // 降级：如果 API 不支持 b64_json，获取 URL 并尝试代理
    const imageUrl = data.data?.[0]?.url || data.images?.[0]?.url
    if (!imageUrl) {
      return NextResponse.json({ error: 'Failed to get image URL' }, { status: 500 })
    }

    // 尝试下载图片以避免 TOS 外链无法访问
    try {
      const imageRes = await fetch(imageUrl, { signal: AbortSignal.timeout(10000) })
      if (imageRes.ok) {
        const blob = await imageRes.blob()
        const buffer = Buffer.from(await blob.arrayBuffer())
        const base64 = buffer.toString('base64')
        const mime = blob.type || 'image/jpeg'
        return NextResponse.json({ success: true, imageUrl: `data:${mime};base64,${base64}` })
      }
    } catch {
      // 下载失败则返回原 URL，前端会显示加载失败的提示
      console.warn('Failed to proxy image from TOS, returning original URL')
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
