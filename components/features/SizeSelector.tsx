'use client'

import clsx from 'clsx'

interface SizeSelectorProps {
  label: string
  sizes: string[]
  selected: string
  onChange: (size: string) => void
}

export function SizeSelector({ label, sizes, selected, onChange }: SizeSelectorProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium">{label}</span>
        {selected && <span className="text-sm text-secondary">已选: {selected}</span>}
      </div>
      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => (
          <button
            key={size}
            type="button"
            aria-pressed={selected === size}
            onClick={() => onChange(size)}
            className={clsx(
              'min-w-[48px] px-4 py-2 border rounded-button text-sm font-medium transition-colors',
              selected === size
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-white hover:border-accent'
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  )
}