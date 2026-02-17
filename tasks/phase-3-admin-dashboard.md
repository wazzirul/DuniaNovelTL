# Phase 3: Admin Dashboard

> **Goal:** CRUD novels & chapters, statistik sederhana, protected by auth.

---

## Tasks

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

## Reference

### Admin App Structure

```text
/(admin)                     → Layout: Sidebar + Auth Guard
  /dashboard/page.tsx        → Stats overview
  /manage
    /novels/page.tsx         → CRUD novel list
    /novels/new/page.tsx     → Create novel form
    /novels/[id]/page.tsx    → Edit novel + chapter list
      /chapters/new/page.tsx → Create/write chapter
```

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

### Coding Standards (Admin)

| Rule               | Detail                                                     |
| :----------------- | :--------------------------------------------------------- |
| **Components**     | Shadcn UI (Card, Button, Input, Table, Dialog) — konsisten |
| **Icons**          | Phosphor Icons ONLY — jangan pakai Lucide                  |
| **Types**          | Selalu definisikan Interface/Type, gunakan `types.ts`      |
| **Error Handling** | Try-catch semua Supabase calls, graceful fallback UI       |
| **Loading States** | Skeleton shimmer for data-fetching, no layout shift        |
