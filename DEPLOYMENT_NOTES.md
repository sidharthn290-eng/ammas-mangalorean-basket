# Amma's Taste Deployment Notes

## Current local project

- Repository folder: `C:\Users\Siddharth naik\mangalorean-cuisine-store`
- Public GitHub repository: `https://github.com/sidharthn290-eng/ammas-mangalorean-basket`
- GitHub Pages preview: `https://sidharthn290-eng.github.io/ammas-mangalorean-basket/`
- Static preview entry file: `index.html`
- Static preview images: `assets/preview/`
- Static preview logo: `assets/logos/ammas-taste-logo.png`

## Full ecommerce build

- Bagisto local build folder: `bagisto-store/`
- The Bagisto folder is intentionally ignored by Git in `.gitignore` because it contains generated vendor files, nested Git repos, Docker/runtime data, and database state.
- Repeatable Bagisto setup script: `bagisto-store/tools/setup-amma-store.php`
- Current local admin URL: `http://localhost/admin/login`
- Current local storefront URL: `http://localhost/`

## What GitHub Pages can show

GitHub Pages can host the public static preview from this repository. It cannot run the full Bagisto store because Bagisto needs a Laravel/PHP server, database, writable storage, and background/runtime configuration.

## Domain hosting path

1. Keep GitHub Pages for a quick static preview if the goal is only showing branding and UI direction.
2. For the real store, deploy Bagisto to a Laravel-compatible VPS or managed PHP host with PHP, Composer, MySQL/MariaDB, Nginx/Apache, SSL, writable storage, and backups.
3. Point the purchased domain DNS to that host.
4. Set Bagisto `APP_URL` to the real domain and configure mail, file storage, payment, shipping, and backups.
5. Add Razorpay and third-party Mumbai delivery only after business/payment account details are ready.

## Public preview limitation

The public preview has product browsing, product detail popups, two photos per product, categories, farm notes, and a preview cart. It does not process real orders, payment, shipping, inventory, or admin changes.
