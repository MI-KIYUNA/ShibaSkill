# API のルーティング
app/api フォルダ内の route.ts ファイルがAPIエンドポイントになる：


```code
app/api/
├── hello/
│   └── route.ts          → /api/hello
├── users/
│   ├── route.ts          → /api/users
│   └── [id]/
│       └── route.ts      → /api/users/123 (動的ルート)


```
