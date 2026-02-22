// lib/constants/api.ts

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'

export const API_PATHS = {
  USERS: '/api/users',
  USER_BY_ID: (id: number) => `/api/users/${id}`,
} as const