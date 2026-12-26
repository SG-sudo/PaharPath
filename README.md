# PaharPath — North Bengal Tours & Travel

A modern, responsive tours and travel web application built for **North Bengal** destinations—covering **Darjeeling**, **Dooars & Gorumara**, **Sandakphu & Phalut**, **Kalimpong**, **Mirik**, **Buxa & Jayanti**, **Sittong Orange Village**, and **Lava, Lolegaon & Rishyap**.

Designed for Indian travelers to browse curated packages, compare seasonal guides, estimate custom routes in INR (`₹`), and submit trip inquiries directly to a **Supabase** Postgres backend with zero upfront token/advance payment required.

---

## Features

- **Editorial Landing Experience**
  - Warm cream canvas (`#FFF9F2`), crisp sticky navbar with **Destinations** and **Tour Packages** dropdowns, custom monoline mountain/pine/flag logo & matching favicon.
  - Display language toggle (**English** / **বাংলা** accents).
  - Infinite partner/trust marquee strip and a 6-photo staggered North Bengal gallery linked directly to destination details.
  - Quick Trip Finder bar (Destination, Travel Date, Guest Count).
- **8 North Bengal Destinations**
  - Filterable by region (`Queen of Hills`, `Dooars & Wildlife`, `Offbeat Villages`, `High-Altitude Treks`).
  - Interactive detail modal with altitude, drive times from NJP/Bagdogra (`IXB`), best season, highlights, and related packages.
- **Curated Tour Packages**
  - Filterable by category (`Family`, `Honeymoon`, `Adventure & Trek`, `Offbeat`, `Wildlife Safari`, `Weekend`) and sortable by recommendation, price, duration, or rating.
  - Day-by-day itinerary timeline modal with inclusions, exclusions, stay type, meal plan, and pickup info.
- **Interactive Custom Route Builder**
  - Mix up to 4 destinations, adjust trip length (2–10 days), group size (1–12 guests), and stay comfort (`Homestay`, `Comfort 3★`, `Heritage 4★+`).
  - Live INR (`₹`) estimate factoring vehicle assignment (`AC Sedan`, `Innova Crysta`, `Tempo Traveller`) and forest/park permits.
- **Send Inquiry Flow & Saved Trips Drawer**
  - Two-step inquiry modal across all packages, destination modals, and custom routes (no upfront token/advance amount).
  - Optional add-ons (**Toy Train Joy Ride**, **Extra Jeep Safari**), child discount calculation, promo code **`PAHAR10`** (10% off), and 5% GST estimate breakdown.
  - Submits directly to Supabase (`public.tour_inquiries`) and keeps a local browser copy inside **My Trip Inquiries**.
- **Pricing Tiers, Seasonal Guide, Testimonials & FAQs**
  - Toggleable pricing view (`Per Person / Day` vs `4-Day Family`).
  - Interactive season planner (`Autumn & Puja`, `Winter Magic`, `Spring Blooms`, `Monsoon Mist`) with temperatures, crowd levels, visibility tips, and packing advice.
  - Traveler reviews from Indian cities, FAQ accordion, and newsletter signup saved to Supabase (`public.newsletter_subscribers`).
- **Fully Responsive**
  - Optimized for mobile, tablet, and desktop viewports with a dedicated mobile drawer menu.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React 19, Vite 6 |
| **Styling** | Tailwind CSS v4 (`@tailwindcss/vite`), Plus Jakarta Sans & Kaushan Script (Google Fonts) |
| **Icons** | Lucide React + custom monoline SVG brand mark |
| **Backend & Database** | Supabase (`@supabase/supabase-js`, Postgres 17, Row Level Security) |
| **Assets** | Locally bundled high-resolution North Bengal photography (`src/assets/`) |

---

## Project Structure

```text
├── public/
│   └── favicon.svg                 # Monoline mountain & flag favicon
├── src/
│   ├── assets/                     # 10 bundled North Bengal editorial photographs
│   ├── components/
│   │   ├── BookingModal.jsx        # Multi-step "Send Inquiry" modal + Supabase insert
│   │   ├── CustomTripPlanner.jsx   # Interactive multi-destination route & ₹ calculator
│   │   ├── DestinationsSection.jsx # Region-filterable North Bengal destinations grid
│   │   ├── DetailModals.jsx        # Destination overview & Day-by-Day itinerary modals
│   │   ├── FaqsAndFooter.jsx       # FAQs, CTA banner, newsletter form + Supabase insert
│   │   ├── HeroSection.jsx         # Hero, marquee strip, collage & quick trip finder
│   │   ├── MyBookingsDrawer.jsx    # Slide-over drawer for locally saved inquiries
│   │   ├── Navbar.jsx              # Sticky navbar, brand logo, dropdowns & mobile menu
│   │   ├── PackagesSection.jsx     # Filterable & sortable tour packages catalog
│   │   └── PricingAndSeasons.jsx   # Pricing tiers, seasonal guide & testimonials
│   ├── data/
│   │   └── northBengalData.js      # Sample destinations, packages, FAQs & pricing data
│   ├── lib/
│   │   └── supabase.js             # Supabase client initialization (env-based)
│   ├── App.jsx                     # Root state, modals & drawer wiring
│   ├── index.css                   # Tailwind v4 theme tokens & animations
│   └── main.jsx                    # React entry point
├── .env.example                    # Environment variable template
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## Supabase Backend Setup

This project uses two Postgres tables in the `public` schema with **Row Level Security (RLS)** enabled:

### 1. `public.tour_inquiries`
Stores submissions from every **"Send Inquiry"** form (packages and custom routes):
- Trip details: `inquiry_ref` (unique, e.g. `PP-2026-XXXX`), `package_id`, `package_title`, `is_custom_route`, `destinations[]`, `duration`, `travel_date`, `pickup_point`, `adults`, `children`, `vehicle_type`, `addon_toy_train`, `addon_extra_safari`
- Guest details: `traveler_name`, `departure_city`, `phone`, `email`, `special_requests`
- Pricing & tracking: `promo_code`, `discount_amount`, `gst_amount`, `total_estimate`, `source_section`, `status` (`new` | `contacted` | `quoted` | `confirmed` | `cancelled`), `created_at`, `updated_at`

### 2. `public.newsletter_subscribers`
Stores footer **Seasonal Offers & Snow Alerts** subscriptions:
- `id`, `email` (unique, format-validated), `status` (`active` | `unsubscribed`), `subscribed_at`

### Security Model
- `anon` and `authenticated` roles are granted **`INSERT` only** with strict `CHECK` constraints and RLS `WITH CHECK` policies (valid phone length, valid email format, `status = 'new'` / `'active'`).
- Public **`SELECT`, `UPDATE`, and `DELETE` are revoked** so traveler contact details and inquiries cannot be read from the browser. Manage all incoming leads privately inside the **Supabase Dashboard → Table Editor**.

---

## Local Development

### Prerequisites
- **Node.js** 18+ and **npm**
- A **Supabase** project (optional for UI browsing; required for saving inquiries & newsletter signups)

### 1. Clone & Install
```bash
git clone https://github.com/SG-sudo/PaharPath.git
cd PaharPath
npm install
```
> **Windows PowerShell tip:** If `npm` is blocked by execution policy, use `npm.cmd install` / `npm.cmd run dev` instead.

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local` and fill in your Supabase project URL and **publishable** key (never use a `service_role` or secret key on the frontend):

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
```

### 3. Run the Dev Server
```bash
npm run dev
```
Open `http://localhost:5173/` in your browser.

### 4. Production Build
```bash
npm run build
npm run preview
```

---

## Deployment

When deploying to **Vercel**, **Netlify**, or **Cloudflare Pages**:
1. Connect the `SG-sudo/PaharPath` repository.
2. Set build command to `npm run build` and output directory to `dist`.
3. Add the following environment variables in the platform dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`

---

## Customization

- **Destinations, packages, prices, FAQs & reviews:** Edit [`src/data/northBengalData.js`](src/data/northBengalData.js).
- **Office address, phone number & footer links:** Edit [`src/components/FaqsAndFooter.jsx`](src/components/FaqsAndFooter.jsx).
- **Brand logo & navigation:** Edit [`src/components/Navbar.jsx`](src/components/Navbar.jsx) and [`public/favicon.svg`](public/favicon.svg).
- **Promo code:** Update the `PAHAR10` check in [`src/components/BookingModal.jsx`](src/components/BookingModal.jsx).

---

## Notes

- All package copy, prices, addresses, and phone numbers are **sample data** ready to be replaced with your live business details.
- `.env.local`, `node_modules/`, and `dist/` are excluded via `.gitignore`.
