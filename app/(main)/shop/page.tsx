'use client'

import { useState } from 'react'
import { ProductCard } from '@/components/features/ProductCard'
import { CategoryFilter } from '@/components/features/CategoryFilter'
import { Container } from '@/components/ui/Container'
import { mockProducts } from '@/lib/mock/products'

type Category = 'all' | 'tops' | 'bottoms' | 'dresses' | 'outerwear'

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('all')

  const filteredProducts = selectedCategory === 'all'
    ? mockProducts
    : mockProducts.filter((p) => p.category === selectedCategory)

  return (
    <Container>
    <div className="py-8">
      <h1 className="text-3xl font-bold mb-8">商店</h1>

      <CategoryFilter
        selected={selectedCategory}
        onChange={setSelectedCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="text-center text-secondary mt-12">
          该分类暂无商品
        </p>
      )}
    </div>
    </Container>
  )
}