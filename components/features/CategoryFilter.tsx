'use client'

import clsx from 'clsx'

type Category = 'all' | 'tops' | 'bottoms' | 'dresses' | 'outerwear'

interface CategoryFilterProps {
  selected: Category
  onChange: (category: Category) => void
}

const categories: { value: Category; label: string }[] = [
  { value: 'all', label: '全部' },
  { value: 'tops', label: '上衣' },
  { value: 'bottoms', label: '裤装' },
  { value: 'dresses', label: '连衣裙' },
  { value: 'outerwear', label: '外套' },
]

export function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map((category) => (
        <button
          key={category.value}
          type="button"
          aria-pressed={selected === category.value}
          onClick={() => onChange(category.value)}
          className={clsx(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors',
            selected === category.value
              ? 'bg-primary text-white'
              : 'bg-surface text-secondary hover:bg-border'
          )}
        >
          {category.label}
        </button>
      ))}
    </div>
  )
}