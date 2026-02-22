// lib/validators/userValidator.ts

/******************
 * 型定義
 ******************/
export type CreateUserInput = {
  email: string
  name: string
  password: string
}

export type UpdateUserInput = {
  email?: string
  name?: string
  password?: string
}

export class ValidationError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'ValidationError'
  }
}

/************************
 * UserValidatorクラス
 ************************/
export class UserValidator {
  
  // メールアドレス
  private static validateEmail(email: string): void {
    if (!email) {
      throw new ValidationError('Email is required')
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      throw new ValidationError('Invalid email format')
    }
  }

  // 名前
  private static validateName(name: string): void {
    if (!name) {
      throw new ValidationError('Name is required')
    }
    
    if (name.length < 1 || name.length > 50) {
      throw new ValidationError('Name must be between 1 and 50 characters')
    }
  }

   // パスワード
  private static validatePassword(password: string): void {
    if (!password) {
      throw new ValidationError('Password is required')
    }
    
    if (password.length < 8) {
      throw new ValidationError('Password must be at least 8 characters')
    }
  }

  // ユーザー作成時のバリデーション
  static validateCreateUser(data: any): CreateUserInput {
    this.validateEmail(data.email)
    this.validateName(data.name)
    this.validatePassword(data.password)
    
    return {
      email: data.email,
      name: data.name,
      password: data.password,
    }
  }

  // ユーザー更新時のバリデーション
  static validateUpdateUser(data: any): UpdateUserInput {
    const validated: UpdateUserInput = {}
    
    if (data.email !== undefined) {
      this.validateEmail(data.email)
      validated.email = data.email
    }
    
    if (data.name !== undefined) {
      this.validateName(data.name)
      validated.name = data.name
    }
    
    if (data.password !== undefined) {
      this.validatePassword(data.password)
      validated.password = data.password
    }
    
    // 何も更新項目がない場合
    if (Object.keys(validated).length === 0) {
      throw new ValidationError('At least one field (email, name, or password) is required')
    }
    
    return validated
  }
}