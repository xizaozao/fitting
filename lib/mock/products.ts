import { BodyType } from './bodyTypes'

export interface Product {
  id: string
  name: string
  category: 'tops' | 'bottoms' | 'dresses' | 'outerwear'
  price: number
  images: string[]
  sizes: string[]
  colors: { name: string; hex: string }[]
  description: string
  tryOnImages: Record<BodyType, string[]>
}

export const mockProducts: Product[] = [
  {
    id: 'prod-001',
    name: '简约白色T恤',
    category: 'tops',
    price: 199,
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: '白色', hex: '#FFFFFF' },
      { name: '黑色', hex: '#1A1A1A' },
    ],
    description: '舒适纯棉面料，简约百搭款式',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400',
        'https://images.unsplash.com/photo-1562157873-818bc0726f68?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400',
        'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400',
        'https://images.unsplash.com/photo-1578681994506-b8f463449011?w=400',
      ],
    },
  },
  {
    id: 'prod-002',
    name: '休闲蓝色衬衫',
    category: 'tops',
    price: 299,
    images: [
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
      'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    colors: [
      { name: '浅蓝', hex: '#93C5FD' },
      { name: '深蓝', hex: '#1E40AF' },
    ],
    description: '透气棉麻材质，休闲款式',
    tryOnImages: {
      slim: [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
      ],
      normal: [
        'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400',
        'https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=400',
      ],
      athletic: [
        'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400',
        'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
      ],
      plus: [
        'https://images.unsplash.com/photo-1602810319428-019690571b5b?w=400',
        'https://images.unsplash.com/photo-1598522325074-042db73aa4e6?w=400',
      ],
    },
  },
  {
    id: 'prod-003',
    name: '经典黑色西裤',
    category: 'bottoms',
    price: 399,
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400',
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=800',
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: '黑色', hex: '#1A1A1A' },
      { name: '深灰', hex: '#374151' },
    ],
    description: '修身剪裁，商务休闲两相宜',
    tryOnImages: {
      slim: ['https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400'],
      normal: ['https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400'],
      athletic: ['https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=400'],
      plus: ['https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400'],
    },
  },
  {
    id: 'prod-004',
    name: '直筒牛仔裤',
    category: 'bottoms',
    price: 329,
    images: [
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400',
      'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800',
    ],
    sizes: ['28', '30', '32', '34', '36'],
    colors: [
      { name: '深蓝', hex: '#1E3A8A' },
      { name: '浅蓝', hex: '#60A5FA' },
    ],
    description: '经典直筒版型，优质牛仔面料',
    tryOnImages: {
      slim: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'],
      normal: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'],
      athletic: ['https://images.unsplash.com/photo-1542272604-787c3835535d?w=400'],
      plus: ['https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400'],
    },
  },
  {
    id: 'prod-005',
    name: '碎花连衣裙',
    category: 'dresses',
    price: 459,
    images: [
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400',
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800',
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      { name: '白底碎花', hex: '#FAFAFA' },
      { name: '黑底碎花', hex: '#1A1A1A' },
    ],
    description: '优雅碎花设计，春季必备',
    tryOnImages: {
      slim: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400'],
      normal: ['https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400'],
      athletic: ['https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400'],
      plus: ['https://images.unsplash.com/photo-1582533567584-acb2e3263e34?w=400'],
    },
  },
  {
    id: 'prod-006',
    name: '简约针织开衫',
    category: 'outerwear',
    price: 559,
    images: [
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400',
      'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800',
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: '米白', hex: '#F5F5DC' },
      { name: '驼色', hex: '#C19A6B' },
    ],
    description: '柔软针织面料，春秋必备单品',
    tryOnImages: {
      slim: ['https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400'],
      normal: ['https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400'],
      athletic: ['https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=400'],
      plus: ['https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400'],
    },
  },
]

export const categoryLabels = {
  tops: '上衣',
  bottoms: '裤装',
  dresses: '连衣裙',
  outerwear: '外套',
} as const
