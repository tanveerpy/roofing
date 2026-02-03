# ProRoof Audit Remediation Plan

## Goal
Implement critical fixes from the ProRoof Website Audit to improve SEO, UX, and Performance.

## Phase 1: SEO Foundation (`seo-specialist`)
- [ ] **Robots & Sitemap**: Create `public/robots.txt` and `src/app/sitemap.ts` to generate dynamic sitemap. → Verify: `npm run build` generates valid `sitemap.xml`.
- [ ] **Metadata Overhaul**: Implement `generateMetadata` in `layout.tsx` and all `page.tsx` files for unique titles/descriptions. → Verify: HTML `<head>` checks.
- [ ] **Canonical Tags**: Add `<link rel="canonical">` to all pages via `metadata` base object. → Verify: Source code check.
- [ ] **Structured Data**: Add JSON-LD schema (SoftwareApplication for Calc, BlogPosting for Blogs). → Verify: Rich Results Test.

## Phase 2: Navigation & Architecture (`frontend-specialist`)
- [ ] **Route Refactor**: Convert `#calculator`, `#guide`, `#faq` into real pages (`/calculator`, `/guide`, `/faq`) to fix "one page" SEO issue. → Verify: Navigation links work and URLs change.
- [ ] **Navigation Update**: Update `Header` and `Footer` links to point to new routes. → Verify: No broken links.

## Phase 3: UX & Performance (`frontend-specialist`)
- [ ] **Alt Text Audit**: Ensure all icons/images have appropriate `alt` attributes (or empty if decorative). → Verify: `lint` check.
- [ ] **Validation Feedback**: Add visual validation states to Calculator inputs. → Verify: Try invalid measurements.
- [ ] **Performance Tuning**: Optimize font loading (ensure `next/font` is used efficiently). → Verify: Lighthouse Audit.

## Verification (`test-engineer`)
- [ ] **Security Scan**: Run `security_scan.py`.
- [ ] **Lint Check**: Run `lint_runner.py`.
- [ ] **Build Check**: Verify `npm run build` succeeds with new routes and sitemap.

## Done When
- [ ] All Audit items (SEO, UX, Architecture) are addressed.
- [ ] Site builds successfully with SSG.
- [ ] Lighthouse score > 90.
