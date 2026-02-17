# PROJECT CONTEXT: INDO-NOVEL-TRANSLATION (FREE TIER)

---

## 1. Project Overview

Platform baca novel terjemahan (CN/KR/JP -> ID) yang fokus pada kecepatan, kemudahan akses (mobile first), dan biaya infrastruktur **Rp0**.

| Attribute        | Detail                                            |
| :--------------- | :------------------------------------------------ |
| **Target User**  | Pembaca novel gratisan (mobile user), ~10k daily  |
| **Admin Role**   | Owner input novel, cover, chapter via admin panel |
| **Monetization** | TBD (future ads), currently non-profit hobby      |
| **Languages**    | CN/KR/JP -> Bahasa Indonesia                      |

---

## 2. Tech Stack (Strict Constraints)

| Layer          | Technology                                          |
| :------------- | :-------------------------------------------------- |
| **Framework**  | Next.js 15 (App Router)                             |
| **Language**   | TypeScript (strict mode)                            |
| **Styling**    | Tailwind CSS + Shadcn UI                            |
| **Database**   | Supabase (Free Tier) — PostgreSQL + Auth + RLS      |
| **Hosting**    | Cloudflare Pages (GitHub integration)               |
| **Icons**      | https://phosphoricons.com/ Phosphor Icons           |
| **State Mgmt** | TanStack Query (React Query) for client/admin fetch |
| **Editor**     | Tiptap or simple Markdown editor (admin)            |
| **Image CDN**  | Cloudinary / ImageKit (free tier)                   |

> **HARD RULE:** Dilarang menggunakan fitur **berbayar** (Vercel Pro, AWS, dll). Semua solusi harus _Serverless_ dan _Free Tier Friendly_.

---

## 3. Design System & Visual Identity

> **Referensi Visual:** [Dribbble — Anime Style Novels UI/UX](https://dribbble.com/shots/22953474-Anime-Style-Novels-UI-UX-Case-Study)
> **Target:** Clean, immersive, dark-mode-heavy interface dengan aksen warna vibrant khas anime/manga apps (Bilibili Comics / Webtoon vibe).

### 3.1 Color Palette

Definisikan sebagai CSS variables di `globals.css`.

| Token                | Tailwind Class | Hex       | Usage                                              |
| :------------------- | :------------- | :-------- | :------------------------------------------------- |
| **Background Base**  | `Slate-950`    | `#020617` | Page background — deep dark blue, bukan pure black |
| **Surface / Card**   | `Slate-900`    | `#0f172a` | Cards, sections, elevated surfaces                 |
| **Primary Accent**   | `Violet-500`   | `#8b5cf6` | CTA buttons, active states, links                  |
| **Secondary Accent** | `Pink-500`     | `#ec4899` | Tags, "New" badges, romance genre highlights       |
| **Text Primary**     | `Slate-50`     | `#f8fafc` | Main readable text                                 |
| **Text Muted**       | `Slate-400`    | `#94a3b8` | Metadata (author, views, timestamps)               |

### 3.2 Typography

| Element           | Font              | Style                                       |
| :---------------- | :---------------- | :------------------------------------------ |
| **UI / Headings** | `Inter`           | Bold, tracking-tight (-0.02em)              |
| **Novel Content** | `Merriweather`    | Serif, default 18px, line-height 1.8        |
| **Reader View**   | User-customizable | Serif / Sans toggle, stored in localStorage |

### 3.3 Radius & Spacing

- **Cards:** `rounded-xl` (12px)
- **Buttons / Badges:** `rounded-full`
- **Spacing:** Loose spacing — mimic "manga panel" layout feel

### 3.4 Component Specifications

#### Novel Card (Portrait)

| Property         | Spec                                                                 |
| :--------------- | :------------------------------------------------------------------- |
| **Aspect Ratio** | 2:3 (portrait standard novel cover)                                  |
| **Image**        | Full cover, `object-cover`, `rounded-lg`                             |
| **Overlay**      | `bg-gradient-to-t from-black/80 to-transparent` di bawah untuk judul |
| **Badges**       | Floating badge pojok kiri atas — "Top 1", "Updated", status          |
| **Hover**        | `scale-105` transition + shadow-glow warna primary                   |

#### Hero Carousel (Homepage)

| Property    | Spec                                                 |
| :---------- | :--------------------------------------------------- |
| **Layout**  | Full width image + glassmorphism text overlay        |
| **Content** | Featured Novel Title, short synopsis, "Read Now" CTA |
| **Effect**  | Auto-slide, scroll-snap, parallax on scroll          |

#### Chapter List (Detail Page)

| Property    | Spec                                           |
| :---------- | :--------------------------------------------- |
| **Layout**  | Grid of boxes (bukan list panjang vertikal)    |
| **Unread**  | Border muted, text normal                      |
| **Read**    | Background muted/transparent, text gray        |
| **Current** | Border primary, text primary                   |
| **Sorting** | Toggle button: "Oldest First" / "Newest First" |

#### Reader Interface ⭐ (Most Important)

| Property       | Spec                                                       |
| :------------- | :--------------------------------------------------------- |
| **Mode**       | Distraction-free — no Navbar/Footer saat reading           |
| **Controls**   | Floating menu — tap tengah layar untuk muncul              |
| **Navigation** | Fixed bottom prev/next buttons                             |
| **Settings**   | Font size, background (Dark / Sepia / White)               |
| **Layout**     | Single column, max-width `prose-lg` (65ch), centered       |
| **Sticky**     | Header (title + chapter name), Footer (prev/next)          |
| **End CTA**    | "Next Chapter" button besar + "Donate/Support" placeholder |

### 3.5 Page Layout Blueprints

#### Homepage (`/`)

```text
┌─────────────────────────────────────┐
│  Logo (L)  │  Search Bar (C)  │ Auth│   ← Header
├─────────────────────────────────────┤
│        Hero Carousel (5 novels)     │   ← Featured
├─────────────────────────────────────┤
│  Daily Updates (Horizontal Scroll)  │   ← Tabs: Sen, Sel, Rab...
├─────────────────────────────────────┤
│  New Arrivals (Grid 2col/5col)      │   ← 2 mobile, 5 desktop
├─────────────────────────────────────┤
│  Ranking (Compact List 1-10)        │
└─────────────────────────────────────┘
```

#### Novel Detail (`/novel/[slug]`)

```text
┌─────────────────────────────────────┐
│   Blurred Cover Background          │
│  ┌────────┐                         │
│  │ Cover  │  Title, Author, Rating  │
│  │ Image  │  Tags (pills row)       │
│  │(float) │  [Read First] [Bookmark]│
│  └────────┘                         │
├─────────────────────────────────────┤
│  Tabs: [Synopsis] [Chapters] [Comments]
├─────────────────────────────────────┤
│  Tab Content                        │
└─────────────────────────────────────┘
```

#### Reader (`/novel/[slug]/[chapter]`)

```text
┌─────────────────────────────────────┐
│  Sticky: Title & Chapter Name       │   ← Hides on scroll down
├─────────────────────────────────────┤
│                                     │
│     Novel content (prose-lg)        │
│     max-width 65ch, centered        │
│                                     │
├─────────────────────────────────────┤
│  [← Prev]        [Next →]          │   ← Sticky footer
└─────────────────────────────────────┘
```

### 3.6 Micro-Interactions & Animations

| Element             | Implementation                              |
| :------------------ | :------------------------------------------ |
| **Page Transition** | Fade in (`motion.div` opacity 0 → 1)        |
| **Loading State**   | Skeleton shimmer matching card aspect ratio |
| **Carousel**        | Scroll-snap behavior                        |
| **Card Hover**      | Scale + glow shadow transition (200ms ease) |
| **Button Press**    | Scale-down 95% + opacity shift              |
| **Chapter Nav**     | Slide transition between chapters           |

---

## 4. AI Skills Definition

Skill set yang WAJIB dikuasai AI saat bekerja di project ini:

### 4.1 Core Skills

| Skill                    | Proficiency                                          |
| :----------------------- | :--------------------------------------------------- |
| Next.js 15 App Router    | SSR, SSG, ISR, route groups, layouts, middleware     |
| TypeScript               | Strict types, generics, Supabase type generation     |
| Supabase                 | PostgreSQL, Auth, RLS policies, Edge Functions       |
| Tailwind CSS + Shadcn UI | Responsive design, dark mode, component composition  |
| TanStack Query           | Query keys, mutations, cache invalidation            |
| SEO                      | Dynamic metadata, sitemap, structured data (JSON-LD) |

### 4.2 Specialized Skills

| Skill                    | Context                                                        |
| :----------------------- | :------------------------------------------------------------- |
| Mobile-First Design      | Touch targets, font sizing ≥16px, swipe navigation             |
| Performance Optimization | ISR caching, lazy loading, bundle splitting                    |
| Cloudflare Pages Deploy  | `next-on-pages`, edge compatibility, build config              |
| Image Optimization       | Custom loader (Cloudinary/ImageKit), responsive images         |
| Reader UX                | Typography, reading modes, bookmarks, scroll management        |
| Free Tier Management     | Supabase limits, Cloudflare limits, CDN budgeting              |
| Anime-Style UI           | Dark mode palette, glassmorphism, glow effects, Phosphor icons |

---

## 5. Development Phases & Task Breakdown

### Phase 1: Foundation Setup

> **Goal:** Project scaffold, database, authentication, dan base layout.

- [ ] **Task 1.1** — Init Next.js 15 project (App Router, TypeScript, Tailwind, Shadcn)
- [ ] **Task 1.2** — Setup design system (`globals.css` — color tokens, fonts, spacing)
- [ ] **Task 1.3** — Setup Supabase project (create tables, enable RLS)
- [ ] **Task 1.4** — Create database schema (novels, chapters, comments)
- [ ] **Task 1.5** — Setup Supabase Auth (email login for admin)
- [ ] **Task 1.6** — Create base layouts:
  - [ ] Public layout (Navbar, Footer, mobile-responsive, dark theme)
  - [ ] Admin layout (Sidebar, Auth Guard middleware)
- [ ] **Task 1.7** — Setup Supabase client (`createClient`, `createServerClient`)
- [ ] **Task 1.8** — Generate TypeScript types from Supabase schema
- [ ] **Task 1.9** — Configure `next.config.js` for Cloudflare Pages compatibility

---

### Phase 2: Public Reader Pages

> **Goal:** Homepage, novel detail, dan chapter reader — following design system specs.

- [ ] **Task 2.1** — Homepage (ISR)
  - [ ] Hero carousel component (glassmorphism overlay, auto-slide)
  - [ ] Novel card component (2:3 portrait, gradient overlay, hover glow)
  - [ ] "Daily Updates" horizontal scroll section (day tabs)
  - [ ] "New Arrivals" grid (2col mobile, 5col desktop)
  - [ ] "Ranking" compact list (1-10)
  - [ ] Pagination or infinite scroll
- [ ] **Task 2.2** — Novel Detail page (`/novel/[slug]`)
  - [ ] Blurred cover background header
  - [ ] Floating cover image + info (title, author, rating, tags pills)
  - [ ] Action buttons ("Read First Chapter", "Bookmark")
  - [ ] Tabbed content: Synopsis / Chapters (grid boxes) / Comments
  - [ ] `generateStaticParams` for SSG
  - [ ] Dynamic metadata (title, description, OG image)
- [ ] **Task 2.3** — Chapter Reader page (`/novel/[slug]/[chapter_slug]`)
  - [ ] Distraction-free reading view (no navbar/footer)
  - [ ] Floating controls menu (tap to reveal)
  - [ ] Previous/Next chapter sticky navigation
  - [ ] Font size + background theme adjuster (Dark/Sepia/White, localStorage)
  - [ ] Reading progress indicator
  - [ ] `generateStaticParams` for SSG
  - [ ] Dynamic metadata per chapter
- [ ] **Task 2.4** — Search page (`/search`)
  - [ ] Full-text search via Supabase `ilike` or `tsvector`
  - [ ] Search results with novel cards
  - [ ] Debounced input

---

### Phase 3: Admin Dashboard

> **Goal:** CRUD novels & chapters, statistik sederhana, protected by auth.

- [ ] **Task 3.1** — Login page (`/login`)
  - [ ] Supabase email/password auth
  - [ ] Redirect to dashboard on success
  - [ ] Error handling (wrong credentials, network)
- [ ] **Task 3.2** — Auth middleware (protect `/admin/*` routes)
- [ ] **Task 3.3** — Dashboard overview (`/admin/dashboard`)
  - [ ] Total novels, total chapters, total views (stat cards)
  - [ ] Recent chapters added
- [ ] **Task 3.4** — Novel Management (`/admin/manage/novels`)
  - [ ] Table list of all novels (Shadcn DataTable)
  - [ ] Create novel form (title, slug auto-gen, cover URL, description, status, country, author)
  - [ ] Edit novel form
  - [ ] Delete novel (confirmation dialog)
- [ ] **Task 3.5** — Chapter Management (`/admin/manage/novels/[id]`)
  - [ ] List all chapters (sorted by index)
  - [ ] Create chapter form (title, slug auto-gen, content via Tiptap/Markdown, index)
  - [ ] Edit chapter (inline or separate page)
  - [ ] Delete chapter (confirmation)
  - [ ] Bulk chapter upload (optional, paste multiple chapters)
- [ ] **Task 3.6** — Image upload flow (Cloudinary/ImageKit integration)

---

### Phase 4: Enhancement & Community

> **Goal:** Fitur tambahan untuk engagement user.

- [ ] **Task 4.1** — Comment system (per chapter)
  - [ ] Login requirement for commenting
  - [ ] Comment list (sorted by newest)
  - [ ] Delete own comment
- [ ] **Task 4.2** — View counter (increment on chapter visit)
  - [ ] Supabase RPC function for atomic increment
  - [ ] Display view count on novel detail
- [ ] **Task 4.3** — Bookmark / Reading history (localStorage or Supabase)
  - [ ] Save last read chapter per novel
  - [ ] "Continue Reading" button on homepage/novel detail
- [ ] **Task 4.4** — Novel status filter on homepage (Ongoing/Completed)
- [ ] **Task 4.5** — Dark mode is DEFAULT, optional light mode toggle

---

### Phase 5: Optimization & Launch

> **Goal:** Performance, SEO, dan deployment final.

- [ ] **Task 5.1** — SEO optimization
  - [ ] Dynamic `generateMetadata` for all public pages
  - [ ] `sitemap.xml` (auto-generated from novels/chapters)
  - [ ] `robots.txt`
  - [ ] JSON-LD structured data (Book, Chapter, BreadcrumbList)
- [ ] **Task 5.2** — Performance optimization
  - [ ] ISR revalidation strategy (on-demand or time-based)
  - [ ] Image lazy loading with blur placeholder
  - [ ] Bundle analysis & code splitting
  - [ ] Prefetch next chapter link
- [ ] **Task 5.3** — Cloudflare Pages deployment
  - [ ] Configure `@cloudflare/next-on-pages`
  - [ ] GitHub Actions CI/CD pipeline
  - [ ] Environment variables setup
  - [ ] Custom domain configuration
- [ ] **Task 5.4** — Error handling & edge cases
  - [ ] 404 page (novel/chapter not found)
  - [ ] Supabase paused/offline fallback
  - [ ] Loading skeletons (shimmer, matching card aspect ratio)
  - [ ] Rate limiting considerations
- [ ] **Task 5.5** — Monitoring & analytics
  - [ ] Cloudflare Analytics (free)
  - [ ] Error tracking (Sentry free tier or console logging)

---

## 6. Workflows

### Workflow: Adding a New Novel

```text
1. Admin login -> /admin/manage/novels
2. Click "Tambah Novel"
3. Fill form: title, slug (auto-gen from title), cover_url, description, status, country, author
4. Submit -> Supabase INSERT into `novels`
5. On success -> redirect to /admin/manage/novels/[id] (chapter management)
6. Trigger ISR revalidation for homepage & novel detail
```

### Workflow: Publishing a Chapter

```text
1. Admin -> /admin/manage/novels/[id]
2. Click "Tambah Chapter"
3. Fill form: title, slug (auto-gen), content (Tiptap editor), index (auto-increment)
4. Submit -> Supabase INSERT into `chapters`
5. On success -> redirect back to chapter list
6. Trigger ISR revalidation for novel detail & new chapter page
```

### Workflow: Local Development

```text
1. Clone repo
2. cp .env.example .env.local (fill Supabase URL + Anon Key)
3. npm install
4. npm run dev
5. Open http://localhost:3000
6. Admin: login with email/password (pre-configured in Supabase Auth)
```

### Workflow: Cloudflare Pages Deployment

```text
1. Push to `main` branch on GitHub
2. Cloudflare Pages auto-detects push
3. Build command: npx @cloudflare/next-on-pages
4. Output directory: .vercel/output/static
5. Environment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
6. Deploy -> live on custom domain
```

### Workflow: Database Schema Changes

```text
1. Plan schema change (add column, new table, etc.)
2. Write migration SQL
3. Apply via Supabase Dashboard SQL Editor or MCP tool
4. Update RLS policies if needed
5. Regenerate TypeScript types (supabase gen types typescript)
6. Update affected components/hooks
7. Test locally -> push -> deploy
```

### Workflow: Implementing a New Component

```text
1. Check design system specs (Section 3) for visual requirements
2. Create component in /components/ (kebab-case.tsx)
3. Use Shadcn primitives + design tokens (color palette, radius, spacing)
4. Apply Phosphor Icons (not Lucide)
5. Add hover/animation effects per micro-interactions spec
6. Test mobile-first (min 375px viewport)
7. Add loading skeleton variant if data-dependent
```

---

## 7. Optimization Guidelines

### 7.1 Performance

| Strategy                    | Implementation                                              |
| :-------------------------- | :---------------------------------------------------------- |
| **ISR / Static Generation** | `generateStaticParams` for novel & chapter pages            |
| **Revalidation**            | `revalidatePath` on admin CRUD, or time-based (60-300s)     |
| **Lazy Loading**            | Dynamic imports for heavy components (editor, comments)     |
| **Image Optimization**      | Custom `next/image` loader → Cloudinary/ImageKit transforms |
| **Prefetching**             | `<Link prefetch>` for next chapter, popular novels          |
| **Bundle Size**             | Tree-shake Shadcn (import only used components)             |

### 7.2 Cost Control (Free Tier Limits)

| Service              | Free Limit                     | Strategy                                  |
| :------------------- | :----------------------------- | :---------------------------------------- |
| **Supabase DB**      | 500MB storage, 2GB transfer    | Text-only content, minimize queries       |
| **Supabase Auth**    | 50,000 MAU                     | Admin-only auth (readers = anonymous)     |
| **Cloudflare Pages** | 500 builds/month, unlimited BW | Reduce build triggers, cache aggressively |
| **Cloudinary**       | 25GB storage, 25GB BW          | Compress covers, use WebP format          |

### 7.3 SEO

| Element               | Implementation                                          |
| :-------------------- | :------------------------------------------------------ |
| **Dynamic Metadata**  | `generateMetadata()` per page with title + description  |
| **Open Graph**        | OG image (cover), title, description for social sharing |
| **Sitemap**           | Auto-generate `/sitemap.xml` from novels & chapters     |
| **Structured Data**   | JSON-LD for Book, Chapter, BreadcrumbList               |
| **Canonical URLs**    | Prevent duplicate content issues                        |
| **Heading Hierarchy** | Single `<h1>` per page, proper `<h2>`-`<h6>` structure  |

### 7.4 Mobile Optimization

| Element           | Guideline                                                 |
| :---------------- | :-------------------------------------------------------- |
| **Font Size**     | Body text ≥ 16px, headings proportional                   |
| **Touch Targets** | Min 44x44px for buttons & links                           |
| **Viewport**      | Proper meta viewport, no horizontal scroll                |
| **Navigation**    | Bottom nav or hamburger menu, swipe for prev/next chapter |
| **Reading Mode**  | Distraction-free view, adjustable font size & line height |

---

## 8. Database Schema (Supabase)

### Table: `novels`

| Column           | Type        | Description                                      |
| :--------------- | :---------- | :----------------------------------------------- |
| `id`             | uuid        | Primary Key (default: `gen_random_uuid()`)       |
| `created_at`     | timestamptz | Default: `now()`                                 |
| `updated_at`     | timestamptz | Auto-update via trigger                          |
| `title`          | text        | Judul Novel                                      |
| `slug`           | text        | **UNIQUE**, URL friendly (e.g., `solo-leveling`) |
| `cover_url`      | text        | URL gambar cover (Cloudinary/ImageKit)           |
| `description`    | text        | Sinopsis                                         |
| `status`         | text        | `'Ongoing'`, `'Completed'`, `'Hiatus'`           |
| `source_country` | text        | `'CN'`, `'KR'`, `'JP'`                           |
| `author`         | text        | Nama pengarang asli                              |
| `total_views`    | int8        | Aggregated view count (default: 0)               |

**RLS Policy:**

- `SELECT` → public (anon)
- `INSERT / UPDATE / DELETE` → authenticated admin only

### Table: `chapters`

| Column       | Type        | Description                                  |
| :----------- | :---------- | :------------------------------------------- |
| `id`         | uuid        | Primary Key                                  |
| `novel_id`   | uuid        | FK → `novels.id` (ON DELETE CASCADE)         |
| `title`      | text        | Judul Chapter (e.g., "Chapter 1: Awal Mula") |
| `slug`       | text        | Unique per novel (e.g., `chapter-1`)         |
| `content`    | text        | Isi novel (HTML or Markdown)                 |
| `index`      | int4        | Urutan chapter (1, 2, 3...) untuk sorting    |
| `views`      | int8        | View counter per chapter (default: 0)        |
| `created_at` | timestamptz | Default: `now()`                             |

**RLS Policy:**

- `SELECT` → public (anon)
- `INSERT / UPDATE / DELETE` → authenticated admin only

**Indexes:**

- `chapters(novel_id, index)` — fast chapter list queries
- `chapters(novel_id, slug)` — fast chapter lookup by slug

### Table: `comments`

| Column       | Type        | Description                                    |
| :----------- | :---------- | :--------------------------------------------- |
| `id`         | uuid        | Primary Key                                    |
| `user_id`    | uuid        | FK → `auth.users.id`                           |
| `novel_id`   | uuid        | FK → `novels.id`                               |
| `chapter_id` | uuid        | FK → `chapters.id` (nullable, for novel-level) |
| `content`    | text        | Isi komentar                                   |
| `created_at` | timestamptz | Default: `now()`                               |

**RLS Policy:**

- `SELECT` → public (anon)
- `INSERT` → authenticated users
- `DELETE` → own comments only (`user_id = auth.uid()`)

---

## 9. App Structure (App Router)

```text
/app
  /(public)                    → Layout: Navbar + Footer (dark theme, mobile responsive)
    /page.tsx                  → Homepage (hero carousel, sections, ISR)
    /search/page.tsx           → Search novels
    /novel
      /[slug]
        /page.tsx              → Novel Detail (blurred cover bg, tabs, SSG)
        /[chapter_slug]
          /page.tsx            → Chapter Reader (distraction-free, SSG)

  /(admin)                     → Layout: Sidebar + Auth Guard
    /dashboard/page.tsx        → Stats overview
    /manage
      /novels/page.tsx         → CRUD novel list
      /novels/new/page.tsx     → Create novel form
      /novels/[id]/page.tsx    → Edit novel + chapter list
        /chapters/new/page.tsx → Create/write chapter

  /login/page.tsx              → Login (admin + optional user)

/components
  /ui                          → Shadcn UI components
  /novel-card.tsx              → Portrait card (2:3, gradient overlay, hover glow)
  /hero-carousel.tsx           → Homepage hero (glassmorphism, auto-slide)
  /chapter-grid.tsx            → Chapter boxes grid (read/unread/current states)
  /reader-view.tsx             → Distraction-free reader (floating controls)
  /search-bar.tsx              → Search input with debounce
  /skeleton-card.tsx           → Shimmer loading skeleton

/lib
  /supabase
    /client.ts                 → Browser Supabase client
    /server.ts                 → Server Supabase client
  /utils.ts                    → Slug generator, formatters
  /types.ts                    → Generated Supabase types

/hooks
  /use-novels.ts               → TanStack Query hooks for novels
  /use-chapters.ts             → TanStack Query hooks for chapters
  /use-auth.ts                 → Auth state hook
  /use-reader-settings.ts     → Font size, theme, reading progress
```

---

## 10. Development Rules & Conventions

### 10.1 Coding Standards

| Rule               | Detail                                                     |
| :----------------- | :--------------------------------------------------------- |
| **Components**     | Shadcn UI (Card, Button, Input, Table, Dialog) — konsisten |
| **Icons**          | Phosphor Icons ONLY — jangan pakai Lucide                  |
| **Types**          | Selalu definisikan Interface/Type, gunakan `types.ts`      |
| **Imports**        | Use `@/` path alias, group by: external → internal → types |
| **Naming**         | Files: `kebab-case.tsx`, Components: `PascalCase`          |
| **Error Handling** | Try-catch semua Supabase calls, graceful fallback UI       |
| **Loading States** | Skeleton shimmer for data-fetching, no layout shift        |
| **Mobile First**   | Design mobile → scale up to desktop, NOT the reverse       |
| **SEO**            | Setiap halaman publik WAJIB `generateMetadata()`           |
| **Dark Mode**      | Default theme = dark, sesuai design system Section 3       |

### 10.2 File Creation Rules

```text
1. Setiap component baru → buat di /components/
2. Setiap hook baru → buat di /hooks/
3. Setiap Supabase utility → buat di /lib/supabase/
4. Shadcn component → install via: npx shadcn-ui@latest add [component]
5. Types → regenerate via: supabase gen types typescript
6. Icons → import from @phosphor-icons/react
```

### 10.3 Git Conventions

```text
- feat: fitur baru
- fix: bug fix
- style: perubahan UI/styling
- refactor: restructure tanpa ubah behavior
- docs: update dokumentasi
- chore: config, dependencies
```

---

## 11. Current Progress Tracker

> Update section ini setiap kali fase selesai.

| Phase                            | Status         | Notes |
| :------------------------------- | :------------- | :---- |
| Phase 1: Foundation Setup        | ⬜ Not Started |       |
| Phase 2: Public Reader Pages     | ⬜ Not Started |       |
| Phase 3: Admin Dashboard         | ⬜ Not Started |       |
| Phase 4: Enhancement & Community | ⬜ Not Started |       |
| Phase 5: Optimization & Launch   | ⬜ Not Started |       |
