import { NextRequest, NextResponse } from 'next/server'
import { UserService } from '@/lib/services/userService'
import { NotFoundError } from '@/lib/exceptions'

const userService = new UserService()

/**
 * 個別ユーザー取得
 * GET /api/users/[id]
 */
export async function GET(
    Request:NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
    try {
        const {id} = await params
        const userId = parseInt(id)

        const user = await userService.getUserById(userId)
        return NextResponse.json({ user })
    } catch (error) {
        console.error('Error fetching user:', error)
        if (error instanceof NotFoundError) {
            return NextResponse.json(
                { error: error.message },
                { status: 404 }
            )
        }
        return NextResponse.json(
            { error: 'Failed to fetch user' },
            { status: 500 }
        )
    }
}
