# todaytrendings

todaytrendings is a lightweight, SEO-friendly news-style website focused on celebrity, games, and sports stories. It uses plain HTML, CSS, and JavaScript, so it is easy to edit, fast to deploy, and simple to maintain without a framework.

## Highlights

- Responsive homepage and article pages for mobile, tablet, laptop, and desktop
- Clean brand setup with `logo.png`, `favicon.png`, and optimized web copies
- Simple content workflow powered by `news-data.js`
- SEO support with canonical tags, Open Graph, Twitter cards, JSON-LD, `robots.txt`, and `sitemap.xml`
- Ad-ready sidebar placements on homepage and article pages
- No build step required

## Project Structure

```text
.
|- index.html
|- detail.html
|- index-home.html
|- styles.css
|- script.js
|- script-detail.js
|- news-data.js
|- robots.txt
|- sitemap.xml
|- logo.png
|- logo-192.png
|- favicon.png
|- favicon-32.png
|- apple-touch-icon.png
`- README.md
```

## Run Locally

Open `index.html` directly in a browser, or use a small local server:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`.

## Content Editing

All story data lives in `news-data.js`.

Each story object includes:

- `id`
- `title_en`
- `title_hi`
- `excerpt_en`
- `excerpt_hi`
- `full_content_en`
- `full_content_hi`
- `image`
- `category`
- `date`
- `readTime`
- `is_trending`
- `keywords`

Current supported categories:

- `celebrity`
- `games`

`is_trending: true` marks the featured homepage story.

## Brand Assets

Source files kept in the project:

- `logo.png`
- `favicon.png`

Optimized files used by the UI:

- `logo-192.png`
- `favicon-32.png`
- `apple-touch-icon.png`

If you replace the source assets later, regenerate the optimized copies too so the site stays fast.

## Ad-Ready Areas

The site already includes reserved ad wrappers so you can add AdSense later without changing the layout structure.

Homepage slots:

- `index.html` sidebar top: `data-ad-slot="sidebar-top"`
- `index.html` sidebar bottom: `data-ad-slot="sidebar-bottom"`

Article page slots:

- `detail.html` sidebar top: `data-ad-slot="article-sidebar-top"`
- `detail.html` sidebar bottom: `data-ad-slot="article-sidebar-bottom"`

Reserved sizes:

- `300 x 250`
- `300 x 600`

Important integration rule:

- Keep the outer `.ad-slot` wrapper in place
- Replace only the inner `.ad-slot-shell` block with your approved AdSense code
- Do not place ad code so close to navigation or buttons that it can cause accidental clicks
- Re-check mobile spacing after adding live ads

## SEO Notes

Files that should stay in the project root:

- `robots.txt`
- `sitemap.xml`

These are meant for crawlers and deployment, not for the frontend UI.

Homepage SEO support:

- Canonical URL
- Dynamic title and description updates
- Open Graph tags
- Twitter tags
- CollectionPage and ItemList structured data

Article SEO support:

- Canonical URL
- NewsArticle structured data
- Breadcrumb structured data
- Article-specific meta updates

## Deployment

This project works well on:

- GitHub Pages
- Netlify
- Vercel
- Any static hosting provider

Before production launch:

1. Update `SITE_CONFIG.url` in `news-data.js` if your final domain changes.
2. Update `robots.txt` and `sitemap.xml` if the domain changes.
3. Verify logo, favicon, and social preview images.
4. Test homepage and article pages on mobile and desktop.
5. If adding AdSense, test ad spacing before applying for full traffic.

## Recommended Maintenance

- Keep article ids unique
- Keep dates in `YYYY-MM-DD` format
- Use compressed images whenever possible
- Verify that featured content still has `is_trending: true`
- Avoid deleting `robots.txt`, `sitemap.xml`, or optimized logo/favicon files

## Repo Hygiene

A `.gitignore` file is included for:

- OS junk files
- editor folders
- logs
- local env files
- `node_modules`

This helps keep the repository clean over time.
