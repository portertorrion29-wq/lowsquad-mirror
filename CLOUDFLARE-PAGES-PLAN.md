# LOW SQUAD — Free Website Resources & Cloudflare Pages Plan

Saved 2026-12-17 at Torrion's direction: keep all free resources ready to go, and move forward with Cloudflare Pages. All options below are $0 all the way — no card on file, no trial that later charges.

## Decision (Torrion, 2026-12-17)
- **Primary host going forward: Cloudflare Pages** (free).
- Firebase Hosting (weelevate.web.app) stays as the second door / backup.
- Build stays plain static HTML (this folder) — perfect fit for Pages.

## Hosting — free tiers checked 2026-12-17
| Host | Free terms | Catch |
|---|---|---|
| **Cloudflare Pages** | Static requests & bandwidth free and unlimited; 500 builds/mo; 100 projects; custom domains + free SSL; no card | 25 MB max per file — videos stay embedded from video platforms |
| Firebase Hosting (Spark) | 10 GB storage, ~360 MB/day transfer, no payment method | Daily transfer cap |
| GitHub Pages | Custom domains, 1 GB site, 100 GB/mo soft bandwidth | Terms bar online business/e-commerce — docs/open code only |
| Netlify Free | Easy drag-and-drop, free forms | 300 credits/mo (~20 deploys or 15 GB) — landing pages/previews only |
| Vercel Hobby | Free | **Not used** — terms limit it to personal, non-commercial use |

## Free back-end (only if a page needs logins/database)
- Supabase Free: 500 MB DB, 50,000 monthly users, unlimited API requests; pauses after ~1 week idle.
- Firebase Spark/Firestore: 1 GB stored, 50K reads / 20K writes per day; no Cloud Storage or Functions on free plan.

## Site building & ready-to-use code (free / open source)
- Astro, Hugo — static site generators, plain HTML output.
- WordPress.org software — free themes/plugins; hosting must be a free host above.
- Webstudio — open-source visual builder.
- Tailwind CSS, Bootstrap — free component frameworks.
- Templates: Astro/Hugo theme galleries, HTML5 UP — only openly licensed code.
- Assets: Google Fonts, Font Awesome Free, unDraw, Pexels/Pixabay (check license per asset).

## Keeping pages updated at $0
- Connect repo once → Cloudflare Pages/Firebase auto-rebuild on every push.
- GitHub Actions (free for public repos) — scheduled build/deploy.
- UptimeRobot free tier — downtime alerts.
- Google Search Console + Cloudflare Web Analytics — free traffic insight.

## Nonprofit programs — open ONLY after IRS 501(c)(3) lands (do not claim early)
- Google for Nonprofits: free Workspace + Ad Grants up to $10,000/mo in search ads.
- Canva for Nonprofits: Canva Pro free, team up to 50.
- Microsoft for Nonprofits: Microsoft 365 Business Basic free up to 300 users.
- GitHub for Nonprofits: Team plan free.
- TechSoup: donated/discounted software — take only genuinely free offers (some carry admin fees).

## Promo codes
None verified. No legitimate code keeps a paid service free long-term; most are expired or card-required trials (disqualified under the $0 rule). Free plans/programs above are the road.

## Cloudflare Pages migration steps (ready to run)
1. Sign in to Cloudflare (account step is Torrion's tap — Cloudflare password is on his open-items list).
2. Pages → Create project → connect the site repo (or direct-upload this build folder).
3. Build settings: framework = None (static), build command = none, output directory = `/` (this folder).
4. `_headers` file in this folder is already prepared (security + cache headers).
5. Add custom domain low-squad-website.com + www, verify SSL is active.
6. Publish, verify publicly, mirror the same publish to the Firebase door.
7. Keep IONOS/domain registration as-is until the Pages door is verified live — never take the current site down first.

## Ready snippet (announcement banner + auto-year footer)
```html
<div style="background:#9AFF2B;color:#000;text-align:center;padding:10px;font-weight:bold">Squad House Residence is coming — nobody gets left behind. <a href="https://linktr.ee/lowsquad">Join LOW SQUAD</a></div>
<footer>© <script>document.write(new Date().getFullYear())</script> LOW SQUAD</footer>
```
