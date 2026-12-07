# Sewa Plus Nepal website

Next.js 15 (App Router) + React 19 + Supabase (enquiry / job application forms).

## Run locally

```bash
npm ci            # or: npm install
cp .env.example .env.local   # then fill in the values (never commit .env.local)
npm run dev       # http://localhost:3000
npm run build && npm run start   # production check
```

## Environment variables (names only - see `.env.example`)

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (existing forms) |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key (existing forms) |
| `NEXT_PUBLIC_SITE_URL` | Optional. Defaults to `https://sewaplusnepal.com.np` (non-www). Used for canonical URLs, Open Graph, `sitemap.xml`, `robots.txt` and JSON-LD. |
| `NEXT_PUBLIC_ENQUIRY_IDEMPOTENCY` | Optional. Set to `on` only after running `supabase/optional-submission-key.sql`. |

## Service pages (14)

Pokhara: `/housekeeping-pokhara`, `/baby-care-pokhara`, `/maternity-care-pokhara`, `/elderly-care-pokhara`, `/nursing-care-pokhara`, `/security-guard-pokhara`, `/driver-services-pokhara`. Kathmandu: the same slugs ending in `-kathmandu`.

- Text content: `app/_seo/data.js`. Template: `app/_seo/SeoPageView.js`. Route + metadata + JSON-LD: `app/[slug]/page.js`. Sitemap/robots: `app/sitemap.js`, `app/robots.js`.
- Each page has: H1 "Professional ... in <city>", location toggle (Pokhara | Kathmandu, crawlable links that keep the service), service sections, "Explore Our Other Services in <city>" (seven text links, current one highlighted), star rating + feedback, FAQ, enquiry CTA (existing Supabase form).
- Homepage: seven service cards; each whole card links to that service's Pokhara page (the per-card enquiry button was removed).

## Nepali calendar (Bikram Sambat)

Opened from "Calendar" in the navigation (after "Work with us"). Files in `app/_calendar/`:

- `bsData.js` - BS month lengths (2070-2083) and the date anchor. To extend, add the next year's row only after confirming it from a published calendar, then raise `MAX_YEAR`.
- `bsDate.js` - BS/AD conversion, Nepal-time "today", Nepali digits/names.
- `holidays.js` - **the file to edit for public holidays** (name, BS date, AD date, region). Saturdays are automatic; do not list them. `regions` is `'all'` or e.g. `['hill']` / `['terai']` (the calendar has a Hills / Terai switch; Pokhara and Kathmandu are hill). Current entries come from the Ministry of Home Affairs 2083 notice: Maghe Sankranti (2083-10-01), Maha Shivaratri (2083-11-22), Fagu Purnima/Holi for hill districts (2083-12-07) and Terai Holi (2083-12-08).
- Saturdays and holidays: red number, flattened with `transform: scaleY(.45)` (no rotation, underline or icon). See `.bsCalDay.off .bsCalNum` in `app/calendar.css`.
- Navigation: previous/next buttons, swipe left/right on touch screens, "Today" button. Navigation stops at the end of the verified data range.

## Star rating and feedback email

The form on every service page posts to `app/api/feedback/route.js`, which emails **sewaplusnepalofficial@gmail.com** through the Resend HTTP API (no extra npm dependency).

1. Create a free Resend account and an API key; set `RESEND_API_KEY` in your hosting environment (server-side, never `NEXT_PUBLIC_`).
2. With Resend's default test sender (`onboarding@resend.dev`) emails are only delivered to the email address that owns the Resend account. To send to any inbox, verify your domain in Resend and set `FEEDBACK_FROM_EMAIL` (for example `Sewa Plus Nepal <feedback@sewaplusnepal.com.np>`).
3. If `RESEND_API_KEY` is missing the form shows a clear error instead of pretending to send.

Feedback is emailed only; it is not stored in Supabase.
## Notes

- All seven services are presented as provided in Pokhara and arranged on request in Kathmandu. Kathmandu pages avoid promising immediate staff or specific timings.
- The homepage `services` list (also used by the enquiry and job-application dropdowns) now holds the seven official services; "Caregiver" was replaced by "Security Guard" and "Driver Services". The service is stored as text (`Security Guard`, `Driver Services`) in `customer_enquiries.service` and `staff_applications.interested_work`. **If those Supabase columns use a CHECK constraint or enum, add the two new values**, otherwise submissions for them will fail.
- Changes to `app/page.js`: seven service cards (whole card links to the Pokhara page, per-card enquiry button removed), Calendar nav item, Services dropdown, Kathmandu location text ("Services available on request"), FAQ wording for the service list, and the duplicate-submission protection described below. Design, colours, animations and layout are otherwise unchanged.
- Page body text on the service pages is English; the header/footer language switch affects only navigation and form labels.

## Navigation, logo and favicon

- "Services" in the navigation is now a compact dropdown (`app/_seo/ServicesMenu.js`, `app/services-menu.css`): seven services, each with plain-text Pokhara | Kathmandu links to its landing page. On mobile it expands inside the hamburger menu.
- The supplied logo replaces `public/logo.jpg` byte-for-byte (header, hero, about, footer and Open Graph all use that file). Favicons are plain resizes of the same image: `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` (Next.js picks these up automatically).

## Enquiry forms and duplicate protection

All forms (homepage and landing pages) use the existing `customer_enquiries` / `staff_applications` inserts into the existing Supabase project. Nothing about tables or CRM was replaced.

- Synchronous lock (`useRef`) blocks double-clicks before React re-renders, in addition to the disabled button.
- An identical payload re-submitted within 30 seconds is treated as an accidental repeat and not inserted again. Anything different (another service, date or requirement), or the same later, is a new enquiry. Phone/email are never used to block repeats.
- Optional server-side protection against retried network requests: run `supabase/optional-submission-key.sql` (adds a nullable column + partial unique index), then set `NEXT_PUBLIC_ENQUIRY_IDEMPOTENCY=on`. Until then the site behaves exactly as before.
- One enquiry inserts one row; the website never creates customer records itself. If your CRM creates customer profiles from enquiries, its own matching rules decide how repeats link to one customer.
