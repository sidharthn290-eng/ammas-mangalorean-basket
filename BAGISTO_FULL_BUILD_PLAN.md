# Amma's Mangalorean Basket - Bagisto Full Build Plan

## Current Repository

- Local folder: `C:\Users\Siddharth naik\mangalorean-cuisine-store`
- GitHub repository: `https://github.com/sidharthn290-eng/ammas-mangalorean-basket`
- Live prototype: `https://sidharthn290-eng.github.io/ammas-mangalorean-basket/`

This repository currently preserves the static HTML prototype, brand logo, and product image assets. The next implementation phase should use Bagisto as the ecommerce/admin platform.

## Business Direction

Build a full self-hosted ecommerce website for Amma's Mangalorean Basket.

Brand line:

`Premium seasonal fruits with a Mangalorean mother's care`

Primary categories:

- Seasonal Fruits
- Fruits
- Grains
- Dry Fruit
- Limited Tiffin Offer

## Why Bagisto

Bagisto is the recommended direction because the requirement is a full store with admin, products, categories, inventory, orders, customers, and checkout workflows. It gives more complete ecommerce/admin behavior out of the box than a custom static site or a headless-only setup.

Medusa remains a possible alternative if the project later needs a TypeScript-first custom commerce engine, but it will require more engineering around storefront, workflows, deployment, and integrations.

## Phase 1 - Local Bagisto Evaluation

Goal: prove that Bagisto can support the store operations locally before customization.

Tasks:

- Install Bagisto locally.
- Create a local database.
- Run migrations and seed initial data.
- Open storefront locally.
- Open admin panel locally.
- Verify admin login.
- Create a test product.
- Place a test order.
- Update order status from admin.

Acceptance criteria:

- Storefront works locally.
- Admin works locally.
- Product creation works.
- Order placement works.
- Order tracking/status update works.

## Phase 2 - Brand Setup

Tasks:

- Configure store name as `Amma's Mangalorean Basket`.
- Add current logo from `assets/logos/ammas-mangalorean-basket.png`.
- Configure INR currency.
- Configure India/Mumbai service context.
- Remove default Bagisto demo branding.
- Preserve a premium, fresh, Mangalorean visual direction.

Acceptance criteria:

- The storefront and admin identity match the brand.
- The website does not look like default Bagisto demo content.

## Phase 3 - Catalog Structure

Create categories:

- Seasonal Fruits
- Fruits
- Grains
- Dry Fruit
- Limited Tiffin Offer

Product data fields needed:

- Name
- SKU
- Category
- Images
- Price
- Quantity options
- Stock
- Origin/source
- Freshness or shelf life
- Storage notes
- Availability status
- Cutoff time where applicable
- Delivery note

Quantity rules:

- Seasonal Fruits and Fruits: `500g`, `1kg`, `2kg`, `3kg`
- Grains: `1kg`, `2kg`, `5kg`
- Dry Fruit: `100g`, `250g`, `500g`, `1kg`
- Limited Tiffin Offer: `1 plate`, `2 plates`, `family pack`

## Phase 4 - Product Setup

Initial products:

- Rambutan
- Mango Stain / Mangosteen
- Avocado
- Strawberry, marked coming soon
- Grapes
- Jamun
- Lychee
- Mango
- Mango Pulp
- Strawberry Jam

Each product should have:

- At least two photos
- Origin/source
- Freshness or shelf-life note
- Storage/use advice
- Category
- Quantity-based pricing
- Stock or availability state

## Phase 5 - Storefront Customization

Required pages:

- Home
- Shop
- Category pages
- Product detail pages
- Cart
- Checkout
- About Amma
- Freshness and Sourcing
- Delivery
- Contact / Custom Orders

UX requirements:

- Mobile-first.
- Clear category navigation.
- Premium, fresh, food-focused UI.
- Prominent logo and brand name.
- Product pages with image carousel.
- Origin and freshness visible on product pages.
- Cart visible and easy to edit.
- Checkout simple enough for family-run operations.

## Phase 6 - Admin Workflow

Admin must support:

- Add/edit products.
- Upload/change product images.
- Set category.
- Set quantity/pricing.
- Mark available, sold out, or coming soon.
- Update inventory.
- View orders.
- Filter orders by status.
- Track order lifecycle.
- View customer details and history.

Order statuses:

- New
- Confirmed
- Packed
- Out for Delivery
- Delivered
- Cancelled

## Phase 7 - Mumbai Delivery Logic

Tasks:

- Add Mumbai pincode validation.
- Add morning/evening delivery slot.
- Add shipping estimate.
- Add tiffin cutoff rules.
- Add delivery notes to admin order view.

Initial payment mode:

- Manual confirmation / pay later.

Later payment:

- Razorpay.

Later shipping:

- Shiprocket or another India logistics provider.

## Phase 8 - Testing Before Deployment

Test locally:

- Storefront desktop.
- Storefront mobile.
- Category browsing.
- Product detail pages.
- Product image carousel.
- Cart updates.
- Checkout.
- Mumbai pincode behavior.
- Admin product creation.
- Admin order view.
- Admin order status update.
- Image uploads.

No public deployment should happen until these pass locally.

## What This Repository Keeps For Now

- Static prototype: `index.html`
- Brand logo: `assets/logos/ammas-mangalorean-basket.png`
- Product image references: `assets/images/*.jpg`
- This Bagisto plan
- GitHub Pages config: `.nojekyll`

The old Next.js scaffold is not part of the Bagisto path and should not be treated as the future app.
