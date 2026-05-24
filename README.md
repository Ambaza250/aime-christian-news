# Aime Christian News

A complete responsive newspaper website for Aime Christian, a Rwandan independent documentary maker. The visual system follows a clean Rwanda news-portal direction with dark blue branding, red accents, strong serif headlines, dense category navigation, featured stories, article pages, category pages, subscription flows, and a simulated journalist CMS.

## Run locally

Use any static server from this folder:

```powershell
cd "C:\Users\HP\Documents\New project\aime-christian-news"
python -m http.server 8080
```

Then open:

```text
http://localhost:8080/
```

## Main routes

- `/`
- `/category/rwanda/`
- `/category/economy/`
- `/article/rwanda-documentary-archives/`
- `/admin/`
- `/about/`
- `/subscribe/`
- `/contact/`
- `/privacy/`

## Notes

- Tailwind is loaded from the CDN for a pure HTML/CSS/JS setup.
- Lucide icons are loaded from CDN.
- Article/category pages infer their slug from the URL and render from `assets/js/data.js`.
- Page links use per-page relative roots (`data-root`) so the site can run under a GitHub Pages subpath.
- A local seed database is included at `assets/db/database.json`; it mirrors the article/category/user data and includes placeholders for comments and newsletter subscribers for a future Firebase migration.
- Firebase is configured in `assets/js/firebase-db.js` and uses Firestore collections: `articles`, `categories`, `journalists`, `newsletterSubscribers`, and `settings`.
- The main admin login is `aime` / `campIO1!`. Use `/admin/` to sync seed data, add/remove journalists, add articles, and remove articles.
- The separate journalist portal is `/journalist/`. Journalist seed accounts can log in there and publish stories without using the main admin dashboard.
- Homepage and category pages sort stories newest-first, using `createdAtMs` when present and article dates as fallback.
- This is a frontend CMS prototype. Move credentials and permissions into Firebase Auth and secure Firestore Rules before production.

## Firebase setup

In Firebase Console, create a Firestore Database and use test mode while developing. After opening `/admin/`, log in as the main admin and click **Sync Seed Data** to upload the current articles, categories, site settings, and journalist accounts.
