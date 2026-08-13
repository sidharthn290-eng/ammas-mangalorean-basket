# Amma's Mangalorean Basket

Static prototype and planning repository for Amma's Mangalorean Basket.

## Links

- GitHub: https://github.com/sidharthn290-eng/ammas-mangalorean-basket
- Live prototype: https://sidharthn290-eng.github.io/ammas-mangalorean-basket/

## Current State

This repository keeps the current static HTML prototype, brand/logo assets, product image assets, and the Bagisto implementation plan.

A local full ecommerce Bagisto install has been created at:

`C:\Users\Siddharth naik\mangalorean-cuisine-store\bagisto-store`

That folder is intentionally ignored by this GitHub Pages repository for now because it contains nested upstream Git repositories, generated Composer/vendor files, Docker runtime data, and local database state. It should not be committed blindly into the static prototype repo.

The planned production direction is a self-hosted Bagisto ecommerce system with:

- Public storefront
- Admin panel
- Product/category management
- Inventory
- Orders
- Customer details
- Mumbai delivery rules
- Payment and shipping integrations later

See [BAGISTO_FULL_BUILD_PLAN.md](BAGISTO_FULL_BUILD_PLAN.md) for the detailed plan.

## Local Full Ecommerce Build

From `C:\Users\Siddharth naik\mangalorean-cuisine-store\bagisto-store`:

```powershell
docker compose -f docker-compose.nginx-php.yml up -d
```

Local URLs:

- Storefront: `http://localhost`
- Admin login: `http://localhost/admin/login`
- Customer registration: `http://localhost/customer/register`
- phpMyAdmin: `http://localhost:3030`
- Mailpit: `http://localhost:8025`

Admin credentials:

- Email: `admin@example.com`
- Password: `admin123`

Stop local services:

```powershell
docker compose -f docker-compose.nginx-php.yml down
```

## Current Files To Keep

- `index.html` - current public prototype and GitHub Pages entry point
- `assets/logos/ammas-mangalorean-basket.png` - approved brand logo
- `assets/images/*.jpg` - current product image assets
- `.nojekyll` - GitHub Pages static hosting config
- `BAGISTO_FULL_BUILD_PLAN.md` - implementation plan
