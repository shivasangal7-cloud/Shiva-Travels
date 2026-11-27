<<<<<<< HEAD
# Shiva Travels — Himachal travel booking starter

A Next.js 14 + TypeScript starter for a Himachal Pradesh travel agency. It includes a responsive customer website, package catalogue, trip enquiry form, API validation, Supabase schema and an admin setup placeholder.

## Important production note

This is a deployable **business starter**, not a fully operational OTA (online travel agency) yet. There is no online payment option. Customers submit an enquiry or call the agency; the team checks hotel/transport availability, shares a quote and confirms the booking manually. It does not claim live hotel inventory, instant reservations, supplier integrations or an operational admin dashboard. These require verified partner inventory, credentials, policies and testing.

## Requirements

- Node.js 20+
- Supabase project
- Vercel account (or another Node.js host)

## Run locally

1. Extract the ZIP and open the project directory.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. Add your Supabase project URL and anon key.
5. In Supabase SQL Editor, run `supabase/schema.sql`.
6. Run `npm run dev` and open http://localhost:3000.

Without Supabase credentials, the public pages load, but the enquiry form will report that its service is not configured.

## Configure the brand

- Edit the brand name and content in `components/Header.tsx`, `components/Footer.tsx` and `app/page.tsx`.
- Update sample packages and image URLs in `lib/data.ts`.
- Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the agency's WhatsApp number in international digits, without `+` or spaces. Set `NEXT_PUBLIC_PHONE_NUMBER` to the agency's call number in international format, including `+`.
- Replace sample prices, package inclusions and images with verified business information.

## Deploy to Vercel

1. Push the project to a private GitHub repository.
2. Import it into Vercel.
3. Add environment variables from `.env.example` in Vercel project settings.
4. Deploy and test enquiry submissions end-to-end.
5. Configure a custom domain and HTTPS.

## Before accepting real customers

- Create a secure admin authentication and role-based authorization flow.
- Add server-side admin CRUD for packages, hotels, inventory, bookings and enquiries.
- Add database policies for admin access; never expose the service-role key to the browser.
- Add rate limiting, CAPTCHA/bot protection, input sanitization, audit logs and backups.
- Add hotel/room availability with date-range locking and concurrency protection.
- Add an admin workflow to contact the customer, record the agreed quotation, mark a booking as confirmed only after supplier availability and customer agreement, and send confirmation by email/WhatsApp or phone.
- Define cancellation terms, GST/tax invoices where applicable, privacy policy, terms, customer support and supplier contracts.
- Confirm hotel and taxi operator authorization, rates and availability before advertising them.
- Test on mobile, run accessibility checks, dependency audits and load/security tests.

## Suggested next build milestones

1. Supabase Auth with admin-only role and protected `/admin` routes.
2. Admin CRUD for packages, hotels, inventory and enquiries.
3. Availability calendar and booking confirmation workflow.
4. Manual booking confirmation workflow and customer notifications.
5. Customer booking history, enquiry status and invoice generation if required.
6. Supplier/operator portal and reconciliation reports.

## Project structure

- `app/` — pages and API routes
- `components/` — shared header/footer
- `lib/` — data and Supabase client
- `supabase/schema.sql` — starter database schema
=======
# Shiva-Travels
This is Tours and Travel website
>>>>>>> 3c674e575c9588c5331c7a44a7941f3c472fec0c
