import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: '请填写所有必填项' },
        { status: 400 }
      )
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: '邮箱格式不正确' }, { status: 400 })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    try {
      await prisma.$transaction(async (tx) => {
        const existingUser = await tx.user.findUnique({ where: { email } })
        if (existingUser) {
          throw new Error('DUPLICATE_EMAIL')
        }
        return tx.user.create({ data: { email, password: hashedPassword } })
      })
    } catch (error) {
      if (error instanceof Error && error.message === 'DUPLICATE_EMAIL') {
        return NextResponse.json(
          { error: '该邮箱已被注册' },
          { status: 400 }
        )
      }
      throw error
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: '注册失败' },
      { status: 500 }
    )
  }
}