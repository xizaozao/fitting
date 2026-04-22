import { ButtonHTMLAttributes, forwardRef } from 'react'
import clsx from 'clsx'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        type="button"
        className={clsx(
          'inline-flex items-center justify-center font-medium transition-colors',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-primary text-white hover:bg-gray-800': variant === 'primary',
            'bg-secondary text-white hover:bg-gray-600': variant === 'secondary',
            'border border-border bg-white text-primary hover:bg-surface': variant === 'outline',
          },
          {
            'px-3 py-1.5 text-sm rounded-button': size === 'sm',
            'px-4 py-2 text-base rounded-button': size === 'md',
            'px-6 py-3 text-lg rounded-button': size === 'lg',
          },
          className
        )}
        disabled={disabled}
        {...props}
      />
    )
  }
)

Button.displayName = 'Button'
