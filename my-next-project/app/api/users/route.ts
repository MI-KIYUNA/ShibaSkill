// app/api/users/route.ts
import { NextResponse } from 'next/server'
import { UserService } from '@/lib/services/userService'
import { UserValidator } from '@/lib/validators/userValidator'

const userService = new UserService()

/**
 * ユーザー一覧取得
 * GET /api/users
 */
export async function GET() {
  try {
    const users = await userService.getAllUsers()
    return NextResponse.json({ users })
  } catch (error) {
    console.error('Error fetching users:', error)
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    )
  }
}

/**
 * ユーザー作成
 * POST /api/users
 */
export async function POST(request: NextRequest) {
  try {
    // リクエストボディを取得
    const body = await request.json()
    
    // バリデーション
    const validatedData = UserValidator.validateCreateUser(body)
    
    // ユーザー作成
    const user = await userService.createUser(validatedData)
    
    return NextResponse.json(
      { user },
      { status: 201 }  // 201 Created
    )
    
  } catch (error: any) {
    console.error('Error creating user:', error)
    
    // メールアドレス重複エラー
    if (error.code === 'P2002') {
      return NextResponse.json(
        { error: 'Email already exists' },
        { status: 409 }  // 409 Conflict
      )
    }
    
    return NextResponse.json(
      { error: 'Failed to create user' },
      { status: 500 }
    )
  }
}