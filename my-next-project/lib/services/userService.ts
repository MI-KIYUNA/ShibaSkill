import { prisma } from '@/lib/prisma'
import { NotFoundError } from '@/lib/exceptions'

export class UserService {
  /**
   * ユーザー一覧を取得
   * 
   */
  async getAllUsers() {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        email: true,
        name: true,
      },
      orderBy: {
        createdAt: 'asc'
      }
    })
    
    return users
  }
  
  /**
   * IDでユーザーを取得
   */
  async getUserById(id: number) {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
      }
    })
    
    if (!user) {
      throw new NotFoundError('User')
    }
    
    return user
  }

/**
 * ユーザーを作成
 */
async createUser(data: { email: string; name: string; password: string }) {
  const user = await prisma.user.create({
    data: {
      email: data.email,
      name: data.name,
      password: data.password,
    },
    select: {
      id: true,
      email: true,
      name: true,
      createdAt: true,
      updatedAt: true,
    },
  })
  
  return user
}
}