# Phase 1: Foundation Setup

> **Goal:** Project scaffold, database, authentication, dan base layout.

---

## Tasks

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

## Reference

### Tech Stack

| Layer          | Technology                                     |
| :------------- | :--------------------------------------------- |
| **Framework**  | Next.js 15 (App Router)                        |
| **Language**   | TypeScript (strict mode)                       |
| **Styling**    | Tailwind CSS + Shadcn UI                       |
| **Database**   | Supabase (Free Tier) — PostgreSQL + Auth + RLS |
| **Hosting**    | Cloudflare Pages (GitHub integration)          |
| **Icons**      | Phosphor Icons                                 |
| **State Mgmt** | TanStack Query (React Query)                   |

### Database Schema

#### Table: `novels`

| Column           | Type        | Description                                |
| :--------------- | :---------- | :----------------------------------------- |
| `id`             | uuid        | Primary Key (default: `gen_random_uuid()`) |
| `created_at`     | timestamptz | Default: `now()`                           |
| `updated_at`     | timestamptz | Auto-update via trigger                    |
| `title`          | text        | Judul Novel                                |
| `slug`           | text        | **UNIQUE**, URL friendly                   |
| `cover_url`      | text        | URL gambar cover (Cloudinary/ImageKit)     |
| `description`    | text        | Sinopsis                                   |
| `status`         | text        | `'Ongoing'`, `'Completed'`, `'Hiatus'`     |
| `source_country` | text        | `'CN'`, `'KR'`, `'JP'`                     |
| `author`         | text        | Nama pengarang asli                        |
| `total_views`    | int8        | Aggregated view count (default: 0)         |

#### Table: `chapters`

| Column       | Type        | Description                           |
| :----------- | :---------- | :------------------------------------ |
| `id`         | uuid        | Primary Key                           |
| `novel_id`   | uuid        | FK → `novels.id` (ON DELETE CASCADE)  |
| `title`      | text        | Judul Chapter                         |
| `slug`       | text        | Unique per novel                      |
| `content`    | text        | Isi novel (HTML or Markdown)          |
| `index`      | int4        | Urutan chapter untuk sorting          |
| `views`      | int8        | View counter per chapter (default: 0) |
| `created_at` | timestamptz | Default: `now()`                      |

#### Table: `comments`

| Column       | Type        | Description                   |
| :----------- | :---------- | :---------------------------- |
| `id`         | uuid        | Primary Key                   |
| `user_id`    | uuid        | FK → `auth.users.id`          |
| `novel_id`   | uuid        | FK → `novels.id`              |
| `chapter_id` | uuid        | FK → `chapters.id` (nullable) |
| `content`    | text        | Isi komentar                  |
| `created_at` | timestamptz | Default: `now()`              |

### RLS Policies

- **novels & chapters:** `SELECT` → public (anon), `INSERT/UPDATE/DELETE` → authenticated admin only
- **comments:** `SELECT` → public, `INSERT` → authenticated users, `DELETE` → own comments only

### Design System Tokens

| Token                | Tailwind Class | Hex       |
| :------------------- | :------------- | :-------- |
| **Background Base**  | `Slate-950`    | `#020617` |
| **Surface / Card**   | `Slate-900`    | `#0f172a` |
| **Primary Accent**   | `Violet-500`   | `#8b5cf6` |
| **Secondary Accent** | `Pink-500`     | `#ec4899` |
| **Text Primary**     | `Slate-50`     | `#f8fafc` |
| **Text Muted**       | `Slate-400`    | `#94a3b8` |
