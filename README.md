# MultiHub Portal

Nền tảng tổng hợp kiến thức đa lĩnh vực xây dựng với Next.js App Router + TypeScript.

## 🚀 Tính năng chính

- **SEO Optimized**: Metadata, OpenGraph, Twitter Cards cho từng route
- **Dark Mode**: Toggle giữa light/dark mode với persistence
- **Responsive Design**: Mobile-first, hoạt động tốt trên mọi thiết bị
- **Client-side Search**: Tìm kiếm tài nguyên real-time
- **Filter & Sort**: Lọc và sắp xếp bài viết đa chiều
- **Pagination**: Phân trang cho danh sách dài

## 📁 Cấu trúc thư mục

```
app/
├── category/[slug]/     # Danh mục với filter/sort
│   ├── page.tsx
│   └── CategoryContent.tsx
├── events/              # Trang sự kiện
│   ├── page.tsx
│   └── EventsContent.tsx
├── post/[id]/           # Chi tiết bài viết
│   ├── page.tsx
│   └── PostContent.tsx
├── resources/           # Trang tài nguyên
│   ├── page.tsx
│   └── ResourcesContent.tsx
├── globals.css
├── layout.tsx           # Root layout với SEO
├── not-found.tsx        # 404 page
└── page.tsx             # Home page

components/
├── EventCard.tsx        # Card sự kiện
├── Footer.tsx           # Footer
├── Header.tsx           # Header sticky + search
├── Pagination.tsx       # Component phân trang
├── PostCard.tsx         # Card bài viết (4 variants)
├── ResourceCard.tsx     # Card tài nguyên
└── ThemeProvider.tsx    # Dark mode context

data/
└── index.ts             # 40 posts + 10 resources + 6 events + categories

lib/
└── utils.ts             # Helper functions (cn, formatDate, formatNumber)

types/
└── index.ts             # TypeScript interfaces
```

## 🛣️ Routes

| Route | Mô tả |
|-------|-------|
| `/` | Home: Hero + Featured + Latest + Sidebar Trending |
| `/category/[slug]` | Category page với filter, sort, pagination |
| `/post/[id]` | Post detail với content, related posts |
| `/resources` | Resources grid với search, type filter |
| `/events` | Events listing với upcoming/past separation |

## 📊 Dữ liệu Mock

- **40 bài viết** across 6 categories
- **10 tài nguyên** (ebook, video, tool, template, article)
- **6 sự kiện** (online, offline, hybrid)
- **6 danh mục**: Công nghệ, Kinh doanh, Thiết kế, Marketing, Phát triển bản thân, Sức khỏe

## 🎨 UI Components

### PostCard Variants
- `default`: Card dạng grid chuẩn
- `featured`: Hero overlay style
- `compact`: Mini card cho sidebar
- `horizontal`: List view layout

### Theme Support
- Light/Dark mode toggle
- Persistent preference (localStorage)
- System preference detection

## 🚀 Chạy dự án

```bash
# Install dependencies
npm install

# Run development
npm run dev

# Build
npm run build
```

## 📝 SEO Features

- Dynamic metadata theo route
- OpenGraph images
- Twitter Cards
- Structured article data
- Semantic HTML

## 🔧 Tech Stack

- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Lucide React Icons
