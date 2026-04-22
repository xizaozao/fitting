'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMockSession } from '@/components/providers/MockSessionProvider'
import clsx from 'clsx'
import { Container } from '@/components/ui/Container'

export function Header() {
  const pathname = usePathname()
  const { user } = useMockSession() || { user: null }

  const isActive = (path: string) => pathname === path

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <Container>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            Fitting
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/shop"
              className={clsx(
                'text-sm font-medium transition-colors',
                isActive('/shop') ? 'text-accent' : 'text-secondary hover:text-primary'
              )}
            >
              商店
            </Link>
            {user && (
              <Link
                href="/profile/model"
                className={clsx(
                  'text-sm font-medium transition-colors',
                  isActive('/profile/model') ? 'text-accent' : 'text-secondary hover:text-primary'
                )}
              >
                我的模型
              </Link>
            )}
          </nav>

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/profile">
                  <span className="text-sm font-medium">{user.email}</span>
                </Link>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <span className="text-sm text-secondary hover:text-primary">登录</span>
                </Link>
                <Link href="/register">
                  <span className="text-sm text-accent hover:underline">注册</span>
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </header>
  )
}