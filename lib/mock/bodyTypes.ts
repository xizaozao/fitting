export type BodyType = 'slim' | 'normal' | 'athletic' | 'plus'

export interface BodyMeasurement {
  height: number
  shoulderWidth: number
  bust: number
  waist: number
  hip: number
  inseam: number
}

export const bodyTypeLabels: Record<BodyType, string> = {
  slim: '偏瘦',
  normal: '标准',
  athletic: '运动型',
  plus: '偏胖',
}

export function calculateBodyType(measurements: BodyMeasurement): BodyType {
  const { bust, waist, hip } = measurements
  const waistHipRatio = waist / hip
  const bustWaistRatio = bust / waist

  if (waistHipRatio < 0.75 && bustWaistRatio > 1.2) {
    return 'athletic'
  }
  if (waistHipRatio > 0.9 || bustWaistRatio < 1.1) {
    return 'plus'
  }
  if (waistHipRatio < 0.8 && bustWaistRatio > 1.15) {
    return 'slim'
  }
  return 'normal'
}
