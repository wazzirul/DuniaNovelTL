# Phase 4: Enhancement & Community

> **Goal:** Fitur tambahan untuk engagement user.

---

## Tasks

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

## Reference

### Comment System

#### Table: `comments`

| Column       | Type        | Description                   |
| :----------- | :---------- | :---------------------------- |
| `id`         | uuid        | Primary Key                   |
| `user_id`    | uuid        | FK → `auth.users.id`          |
| `novel_id`   | uuid        | FK → `novels.id`              |
| `chapter_id` | uuid        | FK → `chapters.id` (nullable) |
| `content`    | text        | Isi komentar                  |
| `created_at` | timestamptz | Default: `now()`              |

#### RLS Policies

- `SELECT` → public (anon)
- `INSERT` → authenticated users
- `DELETE` → own comments only (`user_id = auth.uid()`)

### View Counter

- Use Supabase RPC for atomic `total_views` increment on `novels` table
- Use Supabase RPC for atomic `views` increment on `chapters` table
- Prevent duplicate counting (consider sessionStorage or IP-based throttle)

### Bookmark / Reading History

- **Storage Option A (localStorage):** Simple, no auth required, device-specific
- **Storage Option B (Supabase):** Requires user auth, syncs across devices
- Store: `{ novel_slug: string, chapter_slug: string, timestamp: number }`
- Display "Continue Reading" button when user has saved progress
