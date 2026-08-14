## Migration notes (TanStack Start → React + Vite)

This project was migrated from TanStack Start/SSR to a plain **React + Vite SPA**,
deployable on Vercel without any SSR runtime (fixes the
`TypeError: createCsrfMiddleware is not a function` crash).

**Architecture**
- Routing: React Router (`react-router-dom`), client-side only. Routes: `/` and `/kalaveres`.
- `vercel.json` rewrites everything except `/api/*` to `index.html`, so both routes
  survive a direct refresh/deploy.
- Admin auth + the enquiries list/update, which need a password check and the
  Supabase **service-role** key, now live in `/api/admin/*` as Vercel Serverless
  Functions (plain Node `(req, res)` handlers — no extra framework). The service-role
  key is only ever read in `api/_lib/supabaseAdmin.ts` and never bundled into the
  browser build.
- The admin session is a small HMAC-signed, httpOnly, Secure, SameSite=Lax cookie
  (`api/_lib/session.ts`), replacing TanStack Start's `useSession()`. Same 8h expiry.
- The public enquiry form (`InterestForm`) now inserts directly via the existing
  anon-key Supabase client in the browser instead of round-tripping through a server
  function — it only ever used the anon key, so this is the same privilege level.

**Environment variables** — see `.env.example`. `VITE_`-prefixed vars are for the
browser build; the rest (`ADMIN_USERNAME`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`,
`SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`) must be set as **Vercel project
environment variables** so the `/api/admin/*` functions can read them — they are
never exposed to the client.

**Local dev / build**
```
npm install
npm run build
npm run preview   # serves the production build
```
`npm run dev` starts the Vite dev server for the SPA only — the `/api/*` functions
need `vercel dev` (or a deployed/linked Vercel environment) to run, since plain
`vite dev` doesn't execute serverless functions.

---

# Kalavers Cosmic Launch

Build a premium, artistic, futuristic **single-page Coming Soon website for KALAVERS**.

## 1. PROJECT CONTEXT

Brand name: **KALAVERS**

Tagline from the logo:
**CREATE • INSPIRE • CONNECT**

Launch date:
**30 October 2026**

Kalavers is a new professional creative/social platform designed for creative and professional people — including engineers, designers, artists, doctors, writers, photographers, creators, innovators, developers, architects, entrepreneurs, and other talented individuals.

The long-term vision is similar to a professional creative social network where people can showcase what they create, connect with others, discover talent, and build their professional identity.

However, DO NOT build the full social platform now.

For this project, I ONLY need an extremely polished **COMING SOON / LAUNCHING SOON landing page**.

The website must feel like a real premium startup/product launch page.

---

# 2. IMPORTANT DESIGN DIRECTION

I have provided the official **KALAVERS logo**.

USE THE PROVIDED LOGO AS THE PRIMARY BRAND ASSET.

Do not redesign the logo.

The logo contains:

* Deep navy
* Royal/deep purple
* Violet
* Warm orange
* White background

Use these colors as the visual foundation of the entire website.

Suggested visual palette:

* Deep Navy: #101B45 / similar
* Purple: #56308F / similar
* Violet: #7A3FA3 / similar
* Orange: #F28C45 / similar
* Off-white / white backgrounds

Do not make the website overly colorful.

The design should primarily feel:

**Premium + Minimal + Futuristic + Creative + Intelligent + Artistic**

Think of a combination of:

* premium startup launch website
* creative technology platform
* professional networking platform
* modern portfolio ecosystem
* subtle futuristic interface
* elegant editorial design

Avoid generic SaaS templates.

Avoid excessive cards.

Avoid excessive gradients.

Avoid excessive text.

Avoid stock photos.

Avoid unnecessary sections.

The website must feel intentionally minimal.

---

# 3. MAIN PAGE STRUCTURE

This should be a **single-page Coming Soon website**.

Do NOT create a traditional multi-page marketing website.

The page should contain only the essential content.

Structure:

1. Minimal navbar / brand area
2. Main hero section
3. Launch countdown
4. Short brand statement
5. Small interest/contact form
6. Minimal footer

That's it.

No unnecessary About page.

No Services page.

No Pricing.

No Blog.

No Testimonials.

No FAQ.

No large feature grid.

The entire experience should focus on:

**KALAVERS IS COMING.**

---

# 4. HERO SECTION

The hero must be the strongest part of the website.

Use the KALAVERS logo prominently but elegantly.

Create a large headline inspired by:

**WE'RE BUILDING YOUR WORLD**

But make it specifically relevant to Kalavers.

Use something like:

**WE'RE BUILDING
YOUR CREATIVE WORLD.**

Alternative supporting line:

**A new space for people who create, inspire and connect.**

Another possible small eyebrow:

**SOMETHING NEW IS TAKING SHAPE**

The typography should be large, sophisticated and cinematic.

Use strong typography hierarchy.

Example:

Small label:
**KALAVERS • COMING SOON**

Large headline:
**WE'RE BUILDING
YOUR CREATIVE WORLD.**

Supporting text:

**A new platform for creators, professionals and innovators to showcase, connect and grow.**

Do not put too much text.

---

# 5. HERO VISUAL / 3D EFFECT

Make the hero visually impressive without making it heavy.

Use a subtle abstract 3D/futuristic visual inspired by the Kalavers logo.

The visual concept should represent:

* human creativity
* ideas
* connection
* universe
* professional identity
* creativity expanding outward

The logo already contains a human head with a cosmic orbit/planetary concept.

Use that concept as inspiration.

Possible effect:

A subtle animated cosmic/orbit system behind or around the logo.

Use:

* small floating particles
* very subtle stars
* orbital rings
* glowing purple/orange points
* smooth movement
* depth/parallax
* soft blur
* subtle 3D floating effect

The animation must be elegant.

NOT a flashy gaming website.

NOT a crypto website.

NOT excessive WebGL.

Keep performance high.

If Three.js/WebGL is used, optimize it heavily and provide a graceful fallback for low-end devices.

CSS transforms, gradients, particles and lightweight animations are preferred where possible.

---

# 6. LOGO

Use the uploaded official KALAVERS logo.

The logo should appear:

* clearly
* sharply
* with correct proportions
* without distortion
* without changing its colors

Do not recreate the logo using text.

Do not replace the logo with an icon.

Use the actual supplied asset.

On desktop, position it elegantly near the top/hero.

On mobile, scale it appropriately.

---

# 7. LAUNCH COUNTDOWN

The launch date is:

**30 October 2026**

Create a beautiful live countdown.

Display:

**30 OCTOBER 2026**

Then:

**XX DAYS
XX HOURS
XX MINUTES
XX SECONDS**

The countdown must update every second.

Use the user's local timezone or clearly use a consistent launch timezone.

When the countdown reaches zero, replace the countdown with:

**KALAVERS IS LIVE**

Do not hardcode fake numbers.

The countdown must calculate the actual remaining time dynamically.

Design the countdown minimally.

Use thin typography and subtle borders/glows.

---

# 8. SECRET / MYSTERIOUS BRAND MESSAGE

Include a small creative section near the hero.

Possible wording:

**CREATE.
INSPIRE.
CONNECT.**

Then:

**Your work deserves a world of its own.**

Another small line:

**The next generation of professional creativity is almost here.**

Keep this mysterious.

Do not explain the entire future product.

The goal is to create curiosity.

---

# 9. INTEREST / CONTACT FORM

Near the bottom of the single page, create a very minimal form.

Heading:

**WANT TO KNOW MORE?**

Supporting text:

**Tell us who you are and we'll keep you in the loop.**

Fields:

1. Full Name
2. Gmail / Email Address
3. Optional short message / interest

The form should be visually minimal.

Do NOT create a giant traditional contact form.

Prefer a modern horizontal / floating form layout on desktop and stacked layout on mobile.

Example:

**Your name**
**Your email**
**What are you interested in?**

Then a small submit action.

Also allow:

**Press Enter to submit**

when the user is entering the form.

On successful submission show:

**You're on the list. See you inside Kalavers. ✦**

Do not show a complicated success page.

---

# 10. ADMIN PANEL

Create a very simple admin panel.

Admin URL:

**/kalaveres**

When someone visits:

**/kalaveres**

show an admin login screen.

Admin username:

**kalaveres.in**

Admin password:

**Anmay@26**

IMPORTANT SECURITY REQUIREMENT:

DO NOT expose the admin password or credentials in frontend JavaScript, HTML, localStorage, or publicly accessible source code.

Implement authentication securely using server-side/backend authentication or environment variables.

If Supabase is available, use Supabase Auth/database.

Store credentials securely.

The admin route must not expose inquiry data to unauthenticated visitors.

---

# 11. ADMIN DASHBOARD

The admin dashboard should be extremely simple.

No complicated CMS.

No unnecessary analytics.

Main dashboard title:

**Kalavers Inquiries**

Show submitted inquiries in a clean table.

Columns:

* Name
* Email
* Message
* Date
* Status

Example:

| Name | Email | Message | Date | Status |

Status can simply be:

**New**

or

**Viewed**

Allow admin to mark an inquiry as viewed.

---

# 12. ADMIN CSV EXPORT

Add a button:

**Export CSV**

When clicked, export all inquiries into a CSV file.

The CSV should contain:

* Name
* Email
* Message
* Date
* Status

The downloaded file should open correctly in:

* Microsoft Excel
* Google Sheets
* LibreOffice

Use proper CSV escaping.

Filename example:

**kalavers-inquiries-YYYY-MM-DD.csv**

---

# 13. ADMIN SEARCH

Add a simple search field in the admin dashboard.

Admin should be able to search inquiries by:

* Name
* Email
* Message

Also add simple filtering:

**All**
**New**
**Viewed**

Keep this minimal.

---

# 14. DATA STORAGE

Inquiry submissions must persist.

If Supabase is connected/available, use Supabase for:

* inquiry storage
* authentication
* secure admin access

Create a suitable inquiries table.

Suggested structure:

id
name
email
message
status
created_at

Use proper database security policies.

Only authenticated admin users should be able to read the inquiries.

Public users should ONLY be able to submit the form.

They must not be able to read other submissions.

---

# 15. RESPONSIVE DESIGN

The website MUST look excellent on:

* Desktop
* Laptop
* Tablet
* Mobile

Mobile design is extremely important.

On mobile:

* logo scales correctly
* hero typography remains beautiful
* 3D/particle effects remain lightweight
* countdown becomes a clean grid
* form becomes vertically stacked
* no horizontal scrolling
* animations remain smooth

---

# 16. ANIMATION

Use sophisticated micro-interactions.

Examples:

* logo subtle floating movement
* slow orbital animation
* soft particles
* smooth text entrance
* subtle gradient movement
* hover effects
* elegant button transitions
* scroll reveal

Animation timing should be slow and premium.

Avoid:

* bouncing elements
* excessive spinning
* aggressive zoom effects
* flashy neon
* distracting animations

The overall feeling should be:

**calm, intelligent, futuristic and premium.**

---

# 17. BACKGROUND

Do NOT use a boring plain white background only.

Create a very subtle artistic environment.

Possible design:

Warm white/off-white base with extremely subtle:

* purple radial glow
* orange ambient glow
* navy shadows
* tiny cosmic particles
* very faint orbital lines

Keep the background mostly clean.

The logo and typography must remain the visual focus.

---

# 18. NAVBAR

Keep navbar extremely minimal.

Left:

KALAVERS logo/wordmark.

Right:

**COMING OCTOBER 30, 2026**

Do not add unnecessary navigation links.

Optionally include a tiny:

**● LAUNCHING SOON**

indicator.

On mobile, keep only the logo and launch label.

---

# 19. FOOTER

Very small footer.

Example:

**KALAVERS © 2026**

**CREATE • INSPIRE • CONNECT**

Optionally:

**Launching 30 October 2026**

Do not create a huge footer.

---

# 20. TYPOGRAPHY

Use a premium modern font.

Good choices:

* Inter
* Manrope
* Plus Jakarta Sans
* Sora

Use one primary font family consistently.

Use different weights to create hierarchy.

Hero heading should feel editorial and premium.

Avoid overly rounded childish fonts.

---

# 21. COLOR USAGE

Use the logo as the source of truth.

Primary:

Deep Navy

Secondary:

Purple / Violet

Accent:

Orange

Background:

White / Off-white

Use orange only as a controlled accent.

Example:

Purple → creative technology

Orange → energy / inspiration

Navy → professionalism / trust

White → clarity

---

# 22. SEO

Add proper metadata:

Title:

**Kalavers — Create. Inspire. Connect.**

Description:

**Kalavers is a new professional creative platform for people who create, inspire and connect. Launching 30 October 2026.**

Add Open Graph metadata.

Add favicon using the Kalavers logo if appropriate.

---

# 23. PERFORMANCE

The website must load quickly.

Optimize:

* images
* logo
* fonts
* animations
* JavaScript

Do not install unnecessary packages.

Avoid heavy 3D libraries unless absolutely necessary.

The page should feel premium but remain fast.

---

# 24. ACCESSIBILITY

Make sure:

* text has sufficient contrast
* form fields have labels
* keyboard navigation works
* Enter key submits the form
* buttons have accessible names
* animations respect prefers-reduced-motion
* mobile touch targets are appropriate

---

# 25. IMPORTANT VISUAL REQUIREMENT

The final result must NOT look like a normal template.

I want the first impression to be:

**"What is this? This looks like a new creative platform launching soon."**

The design should feel like a mysterious product launch.

Think:

**Apple-level simplicity + modern creative platform + subtle cosmic identity + premium startup launch.**

But do NOT copy Apple's design.

Create an original Kalavers identity.

---

# 26. MAIN HERO COPY

Use this as the primary direction:

Small label:

**KALAVERS • LAUNCHING SOON**

Main:

**WE'RE BUILDING
YOUR CREATIVE WORLD.**

Supporting:

**A new space for creators, professionals and innovators to create, inspire and connect.**

Countdown:

**LAUNCHING 30 OCTOBER 2026**

CTA/form section:

**WANT TO KNOW MORE?**

**Leave your name and email. We'll keep you updated.**

Success:

**You're on the list. See you inside Kalavers. ✦**

---

# 27. FINAL PRODUCT REQUIREMENT

Build the complete working website, not just a visual mockup.

The final application must include:

✓ Single-page Kalavers Coming Soon landing page
✓ Official supplied Kalavers logo
✓ Navy + purple + orange visual identity
✓ Premium futuristic aesthetic
✓ Subtle 3D/cosmic/orbit visual effects
✓ Live countdown to 30 October 2026
✓ Responsive desktop/mobile design
✓ Name + email + optional message inquiry form
✓ Enter-to-submit behavior
✓ Persistent inquiry storage
✓ Secure /kalaveres admin login
✓ Admin inquiry dashboard
✓ Search/filter inquiries
✓ Mark inquiries as viewed
✓ CSV export
✓ Secure authentication
✓ SEO metadata
✓ Fast loading
✓ Accessible UI
✓ Smooth premium animations

MOST IMPORTANT:

Keep the website SIMPLE.

Do not add unnecessary sections.

The website should communicate only three things:

**KALAVERS IS COMING.**

**30 OCTOBER 2026.**

**CREATE • INSPIRE • CONNECT.**

Make it visually unforgettable while remaining minimal.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/879bb64b-999d-4422-952a-24eadf251f6a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
