'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useMockSession } from '@/components/providers/MockSessionProvider'
import clsx from 'clsx'
import { Container } from '@/components/ui/Container'

export function Header() {
  const pathname = usePathname()
  const { user } = useMockSession() || { user: null }
  const [menuOpen, setMenuOpen] = useState(false)

  const isActive = (path: string) => pathname === path

  const navLinks = (
    <>
      <Link
        href="/shop"
        onClick={() => setMenuOpen(false)}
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
          onClick={() => setMenuOpen(false)}
          className={clsx(
            'text-sm font-medium transition-colors',
            isActive('/profile/model') ? 'text-accent' : 'text-secondary hover:text-primary'
          )}
        >
          我的模型
        </Link>
      )}
    </>
  )

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border">
      <Container>
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold">
            Fitting
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks}
          </nav>

          {/* Desktop user info */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <Link href="/profile">
                <span className="text-sm font-medium">{user.email}</span>
              </Link>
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

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md text-primary hover:bg-surface"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="菜单"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <div className="md:hidden border-t border-border bg-white">
          <Container>
            <div className="py-4 space-y-4">
              <nav className="flex flex-col space-y-3">
                {navLinks}
              </nav>
              <div className="pt-3 border-t border-border">
                {user ? (
                  <Link href="/profile" onClick={() => setMenuOpen(false)}>
                    <span className="text-sm font-medium">{user.email}</span>
                  </Link>
                ) : (
                  <div className="flex space-x-4">
                    <Link href="/login" onClick={() => setMenuOpen(false)}>
                      <span className="text-sm text-secondary hover:text-primary">登录</span>
                    </Link>
                    <Link href="/register" onClick={() => setMenuOpen(false)}>
                      <span className="text-sm text-accent hover:underline">注册</span>
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>
  )
}