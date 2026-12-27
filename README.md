# PawMart — University Project

PawMart is a responsive pet store developed as a university project. Explore the live demo at https://pawmart-university.muhammadikramwebdev.workers.dev/. It demonstrates product discovery, customer accounts, a shopping cart, cash-on-delivery checkout and an administrative dashboard.

The application runs on Cloudflare Workers with a D1 database. Its storefront includes 150 sample products across 15 categories and locally bundled illustrations. Prices, product descriptions, ratings, reviews and contact details are demonstration content.

## Features

- Product categories, search, sorting and product details
- Customer registration, login, profile and order history
- Shopping cart and cash-on-delivery checkout
- Server-side stock checks and transactional order placement
- Admin product, category, customer and order management
- Contact form and newsletter records
- Three-slide responsive homepage carousel
- Order notification outbox, ready for an email provider
- Responsive desktop and mobile layouts

## Project structure

- `worker.js` contains the Cloudflare Worker application.
- `schema.sql` and `seed.sql` define the database and demonstration products.
- `assets/` contains the styles, fonts and product illustrations.

## Academic use

This is a demonstration project. Business details and testimonials are fictional. Review security, privacy, backups and operational requirements before using it for actual customer orders. It does not process online payments or send transactional emails.

## Data and deployment

The Cloudflare version uses D1 instead of MySQL. The `DB` Worker binding must reference the D1 database, and `ASSETS` serves the local `assets` directory. Initialise an empty D1 database with `schema.sql` followed by `seed.sql`, `catalog-expansion.sql`, `pet-houses.sql` and `premium-collections.sql` exactly once. The image assets remain local to the project. Product images uploaded by an administrator are stored in D1.

The database includes demo seed records. The original PHP/XAMPP project and this Cloudflare adaptation are separate versions. The Cloudflare backend was developed for the Workers runtime and was deployed using the Cloudflare API.

## Security notes

Passwords are hashed, sessions use secure HTTP-only cookies, and order totals are calculated using current server-side product records. Do not commit production secrets or customer information to a repository. Contact details, star ratings and testimonials are sample data. The application currently has no password recovery or email verification. Use it as an academic demonstration until these and a full security review have been completed.

## Order notification setup

New orders are queued for email notification to the store owner. Email delivery requires a configured provider. The demo can use a Resend account whose verified login email matches the destination, with a send-only API key stored as the Worker secret `RESEND_API_KEY`, and the destination configured in the Worker as `NOTIFY_TO`. The provider test sender supports only the Resend account owner and is intended for testing. A verified sending domain is needed for production use. Pending notifications retry on the scheduled Worker. Never add API keys to the repository.
