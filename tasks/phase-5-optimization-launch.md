# Phase 5: Optimization & Launch

> **Goal:** Performance, SEO, dan deployment final.

---

## Tasks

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

## Reference

### Performance Strategies

| Strategy                    | Implementation                                              |
| :-------------------------- | :---------------------------------------------------------- |
| **ISR / Static Generation** | `generateStaticParams` for novel & chapter pages            |
| **Revalidation**            | `revalidatePath` on admin CRUD, or time-based (60-300s)     |
| **Lazy Loading**            | Dynamic imports for heavy components (editor, comments)     |
| **Image Optimization**      | Custom `next/image` loader → Cloudinary/ImageKit transforms |
| **Prefetching**             | `<Link prefetch>` for next chapter, popular novels          |
| **Bundle Size**             | Tree-shake Shadcn (import only used components)             |

### SEO Implementation

| Element               | Implementation                                          |
| :-------------------- | :------------------------------------------------------ |
| **Dynamic Metadata**  | `generateMetadata()` per page with title + description  |
| **Open Graph**        | OG image (cover), title, description for social sharing |
| **Sitemap**           | Auto-generate `/sitemap.xml` from novels & chapters     |
| **Structured Data**   | JSON-LD for Book, Chapter, BreadcrumbList               |
| **Canonical URLs**    | Prevent duplicate content issues                        |
| **Heading Hierarchy** | Single `<h1>` per page, proper `<h2>`-`<h6>` structure  |

### Free Tier Limits to Monitor

| Service              | Free Limit                     | Strategy                                  |
| :------------------- | :----------------------------- | :---------------------------------------- |
| **Supabase DB**      | 500MB storage, 2GB transfer    | Text-only content, minimize queries       |
| **Supabase Auth**    | 50,000 MAU                     | Admin-only auth (readers = anonymous)     |
| **Cloudflare Pages** | 500 builds/month, unlimited BW | Reduce build triggers, cache aggressively |
| **Cloudinary**       | 25GB storage, 25GB BW          | Compress covers, use WebP format          |

### Deployment Workflow

```text
1. Push to `main` branch on GitHub
2. Cloudflare Pages auto-detects push
3. Build command: npx @cloudflare/next-on-pages
4. Output directory: .vercel/output/static
5. Environment variables: NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY
6. Deploy -> live on custom domain
```

### Mobile Optimization Checklist

| Element           | Guideline                                                 |
| :---------------- | :-------------------------------------------------------- |
| **Font Size**     | Body text ≥ 16px, headings proportional                   |
| **Touch Targets** | Min 44x44px for buttons & links                           |
| **Viewport**      | Proper meta viewport, no horizontal scroll                |
| **Navigation**    | Bottom nav or hamburger menu, swipe for prev/next chapter |
| **Reading Mode**  | Distraction-free view, adjustable font size & line height |
