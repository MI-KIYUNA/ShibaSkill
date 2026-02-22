// app/users/new/page.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { API_BASE_URL, API_PATHS } from '@/lib/constants/api'

export default function UserNewPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    email: '',
    name: '',
    password: '',
  })
  const [error, setError] = useState<string>('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // フォーム送信処理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      const res = await fetch(`${API_BASE_URL}${API_PATHS.USERS}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Failed to create user')
        setIsSubmitting(false)
        return
      }

      // 成功したら一覧画面に戻る
      router.push('/users')
    } catch (err) {
      setError('Failed to create user')
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      <h1>ユーザー 新規登録</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">名前</label>
          <br />
          <input
            type="text"
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>

        <br />

        <div>
          <label htmlFor="email">メールアドレス</label>
          <br />
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>

        <br />

        <div>
          <label htmlFor="password">パスワード</label>
          <br />
          <input
            type="password"
            id="password"
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            required
          />
        </div>

        <br />

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? '登録中...' : '登録'}
        </button>
        
        <button type="button" onClick={() => router.push('/users')}>
          キャンセル
        </button>
      </form>
    </div>
  )
}