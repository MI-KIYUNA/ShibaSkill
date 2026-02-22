# Prisma ORM

## 📖 概要

**Prisma**は、Node.jsとTypeScriptアプリケーション向けの次世代ORM（Object-Relational Mapping）ツールです。

### ORMとは？

- データベースとアプリケーションの間に立つ抽象化レイヤー
- SQLを直接書かずに、プログラミング言語でデータベース操作ができる
- オブジェクト指向とリレーショナルデータベースの橋渡し役

### Prismaの役割

- データベーススキーマの定義と管理
- 型安全なデータベースクエリの実行
- マイグレーション管理
- データベースのGUIツール提供

---

## ✨ 主な特徴

### 1. 型安全（Type Safety）

- TypeScriptとの高い親和性
- コンパイル時にエラーを検知
- IDEの自動補完が効く

```typescript
// 型が自動推論される
const user = await prisma.user.findUnique({
  where: { id: 1 }
})
// user.email ← 自動補完が効く
```

### 2. 自動生成（Auto-Generation）

- `schema.prisma`からデータベースモデル、型、クライアントAPIを自動生成
- スキーマを変更すると自動的にTypeScriptの型も更新される

### 3. 直感的なクエリAPI

- SQLを書かずに直感的にデータ操作
- メソッドチェーンで複雑なクエリも簡潔に記述

```typescript
const users = await prisma.user.findMany({
  where: { email: { contains: 'example.com' } },
  include: { posts: true },
  orderBy: { createdAt: 'desc' }
})
```

### 4. マイグレーション管理

- スキーマ変更をバージョン管理
- 開発環境と本番環境のデータベースを同期

### 5. 複数データベース対応

- PostgreSQL
- MySQL
- SQLite
- SQL Server
- MongoDB
- CockroachDB

### 6. 強力なツール群

- **Prisma Client** - 型安全なデータベースクライアント
- **Prisma Migrate** - マイグレーション管理ツール
- **Prisma Studio** - データベースのGUIツール（ブラウザで操作可能）

---

## 🚀 初期化（Init）

### 1. インストール

```bash
npm install @prisma/client
npm install -D prisma
```

### 2. Prisma初期化

```bash
npx prisma init
```

これで以下のファイルが作成されます：

- `prisma/schema.prisma` - データベーススキーマ定義ファイル
- `.env` - 環境変数ファイル（DATABASE_URLなど）

### 3. 生成されるファイル構造

```
プロジェクトルート/
├── prisma/
│   └── schema.prisma    # データベーススキーマ
├── .env                 # 環境変数
└── ...
```

### 4. `schema.prisma` の基本構造

```prisma
// Prisma Clientの設定
generator client {
  provider = "prisma-client-js"
}

// データベース接続設定
datasource db {
  provider = "postgresql"  // 使用するDB
  url      = env("DATABASE_URL")  // 接続文字列
}

// データモデル定義
model User {
  id        Int      @id @default(autoincrement())
  email     String   @unique
  name      String?
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### 5. `.env` ファイル

```env
DATABASE_URL="postgresql://username:password@localhost:5432/mydb?schema=public"
```

---

## 🔄 開発フロー

1. **`schema.prisma`でモデル定義** - データベース構造を設計
2. **マイグレーション実行** - スキーマをデータベースに反映
3. **Prisma Client生成** - TypeScript型とAPIを自動生成
4. **コードで使用** - 型安全にデータベース操作

---

## 📚 参考リンク

- [Prisma公式ドキュメント](https://www.prisma.io/docs)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)
- [Prisma Client API](https://www.prisma.io/docs/reference/api-reference/prisma-client-reference)
