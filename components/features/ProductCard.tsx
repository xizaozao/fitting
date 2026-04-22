import Image from 'next/image'
import Link from 'next/link'
import { Product } from '@/lib/mock/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/shop/${product.id}`}>
      <div className="bg-white rounded-card border border-border overflow-hidden cursor-pointer hover:shadow-md transition-shadow">
        <div className="aspect-square relative bg-surface">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </div>
        <div className="p-4">
          <h3 className="font-medium mb-1 truncate">{product.name}</h3>
          <p className="text-accent font-semibold">¥{product.price}</p>
        </div>
      </div>
    </Link>
  )
}