'use client'

import clsx from 'clsx'

interface Color {
  name: string
  hex: string
}

interface ColorSelectorProps {
  label: string
  colors: Color[]
  selected: string
  onChange: (color: string) => void
}

export function ColorSelector({ label, colors, selected, onChange }: ColorSelectorProps) {
  return (
    <div>
      <div className="flex justify-between items-center mb-3">
        <span className="font-medium">{label}</span>
        {selected && <span className="text-sm text-secondary">已选: {selected}</span>}
      </div>
      <div className="flex flex-wrap gap-3">
        {colors.map((color) => (
          <button
            key={color.name}
            type="button"
            aria-label={color.name}
            onClick={() => onChange(color.name)}
            className={clsx(
              'w-10 h-10 rounded-full border-2 transition-all',
              selected === color.name
                ? 'border-accent ring-2 ring-accent ring-offset-2'
                : 'border-border hover:border-secondary'
            )}
            style={{ backgroundColor: color.hex }}
            title={color.name}
          />
        ))}
      </div>
    </div>
  )
}