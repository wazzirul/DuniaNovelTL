# Phase 2: Public Reader Pages

> **Goal:** Homepage, novel detail, dan chapter reader — following design system specs.

---

## Tasks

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

## Reference

### Page Layout Blueprints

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

### Component Specifications

#### Novel Card (Portrait)

| Property         | Spec                                                |
| :--------------- | :-------------------------------------------------- |
| **Aspect Ratio** | 2:3 (portrait standard novel cover)                 |
| **Image**        | Full cover, `object-cover`, `rounded-lg`            |
| **Overlay**      | `bg-gradient-to-t from-black/80 to-transparent`     |
| **Badges**       | Floating badge pojok kiri atas — "Top 1", "Updated" |
| **Hover**        | `scale-105` transition + shadow-glow warna primary  |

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
