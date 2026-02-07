# Viewの作成

app フォルダ内の フォルダ構造 がそのままURLになります：


```code
app/
├── page.tsx              → /
├── about/
│   └── page.tsx          → /about
├── blog/
│   ├── page.tsx          → /blog
│   └── [id]/
│       └── page.tsx      → /blog/123 (動的ルート)

```
