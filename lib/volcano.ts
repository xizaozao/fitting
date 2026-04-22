const VOLCANO_API_URL = 'https://ark.cn-beijing.volces.com/api/v3/images/generations'
const API_KEY = process.env.VOLCANO_API_KEY

export interface TryOnResponse {
  imageUrl: string
  inferenceTime?: number
  seed?: number
}

export async function generateTryOnImage(
  userImage: string,
  productImage: string,
  size?: string,
  extraImage?: string,
  extraPrompt?: string
): Promise<TryOnResponse> {
  if (!API_KEY) {
    throw new Error('VOLCANO_API_KEY is not set')
  }

  const images = [userImage, productImage]
  let prompt = `Virtual try-on: Replace the person's clothing with the garment shown in the second image. Maintain the person's face, body shape, pose, and proportions exactly. The new garment should look naturally worn on the person's body. High quality fashion photography, full body shot, clean studio background.`

  if (size) {
    prompt += ` The garment size is ${size}. Adjust the fit accordingly.`
  }

  if (extraImage && extraPrompt) {
    images.push(extraImage)
    prompt += ` ${extraPrompt}`
  }

  const response = await fetch(VOLCANO_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'doubao-seedream-4-5-251128',
      prompt: prompt,
      image: images,
      size: '2k',
      watermark: false,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Volcano API error: ${response.status} - ${error}`)
  }

  const data = await response.json()

  if (data.error) {
    throw new Error(`Volcano API error: ${data.error.message || data.error}`)
  }

  return {
    imageUrl: data.data?.[0]?.url || data.images?.[0]?.url,
    inferenceTime: data.timings?.inference,
    seed: data.seed,
  }
}
