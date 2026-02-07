# MyNextApp
Next.jsを使ったTypeScriptの勉強


# 開発環境構築

```code
# プロジェクト作成
npx create-next-app@latest my-next-project --typescript --tailwind --app --eslint

# プロジェクトに移動
cd my-next-project

✔ Would you like to use TypeScript? … Yes
✔ Would you like to use ESLint? … Yes
✔ Would you like to use Tailwind CSS? … Yes
✔ Would you like to use `src/` directory? … No
✔ Would you like to use App Router? … Yes
✔ Would you like to customize the default import alias? … No
```

3-1. Neonアカウント作成

https://neon.tech にアクセス
GitHubアカウントでサインアップ（無料）

3-2. プロジェクト作成
"New Project" をクリック
プロジェクト名: my-fullstack-app-dev (開発用)
Region: Tokyo (ap-southeast-1) または近いリージョン
PostgreSQL version: 15
"Create Project" をクリック
Neonの管理画面で接続文字列を取得する

ステップ4: Prisma セットアップ

```code
# Prismaの初期化
npx prisma init
```
