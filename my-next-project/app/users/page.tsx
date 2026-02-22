// app/users/page.tsx
import Link from 'next/link'
import { API_BASE_URL, API_PATHS } from '@/lib/constants/api'

// ユーザーデータ型
type User = {
  id: number
  email: string
  name: string
}


// ajax処理でユーザー一覧を取得
async function getUsers(): Promise<User[]> {
  const res = await fetch(`${API_BASE_URL}${API_PATHS.USERS}`, {
    cache: 'no-store'  // 常に最新データを取得
  })
  
  if (!res.ok) {
    throw new Error('Failed to fetch users')
  }
  
  const data = await res.json()
  return data.users
}

// ページコンポーネント
export default async function UsersPage() {
  const users = await getUsers()
  
  return (
    <div>
      <h1>ユーザー 一覧</h1>
      
      <table border={1}>
        <thead>
          <tr>
            <th>ID</th>
            <th>名前</th>
            <th>メールアドレス</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {users.length === 0 && <p>ユーザーがいません</p>}
    </div>
  ) 
}