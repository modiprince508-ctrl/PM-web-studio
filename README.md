# PM Web Studio

Agency portfolio and lead-management web application for **PM Web Studio**, built with React, Vite, Tailwind CSS, Framer Motion, and Supabase.

**Live Website:** [pm-web-studio.pages.dev](https://pm-web-studio.pages.dev)

---

## Overview & Purpose

PM Web Studio showcases web design and development services for local businesses while providing a structured enquiry intake and an authenticated admin dashboard for managing incoming client leads.

## Key Features (Verified from Source)

- **Multi-Page Agency Experience:** Client-side routing via `react-router-dom` across `Home`, `Services`, `Work`, `About`, and `Contact` (`src/App.jsx`).
- **Service-Aware Enquiry Form:** Interactive contact flow (`src/pages/Contact.jsx`) mapping selected services to estimated budget tiers and storing enquiries in Supabase.
- **Admin Lead Management:** Protected `/admin` routes (`AdminLogin.jsx`, `AdminDashboard.jsx`, `AdminLayout.jsx`) backed by Supabase authentication.
- **Motion & UI:** Smooth scroll-triggered reveal animations using `framer-motion` and icons from `lucide-react`.

## Technology Stack

- **Frontend:** React 19, Vite 8, React Router v7, Tailwind CSS v4, Framer Motion, Lucide React
- **Backend / Database:** Supabase (`@supabase/supabase-js`)
- **Linting:** Oxlint (`.oxlintrc.json`)

## Project Structure

```text
├── public/               # Static assets and _redirects for SPA routing
├── src/
│   ├── components/       # Navbar, Footer, Logo, AdminLayout
│   ├── lib/supabase.js   # Supabase client initialization
│   ├── pages/            # Home, Services, Work, About, Contact
│   └── pages/admin/      # AdminLogin, AdminDashboard
├── .env.example          # Required environment variable keys
├── package.json
└── vite.config.js
```

## Installation & Local Setup

```bash
git clone https://github.com/modiprince508-ctrl/PM-web-studio.git
cd PM-web-studio
npm install
```

### Environment Configuration

Copy `.env.example` to `.env` and populate your own Supabase project credentials:

```env
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

### Run Locally

```bash
npm run dev      # Start Vite development server
npm run build    # Build production bundle
npm run lint     # Run Oxlint checks
```

## Deployment

Deployed as a static Vite build on Cloudflare Pages (`public/_redirects` handles SPA client-side routing) at [pm-web-studio.pages.dev](https://pm-web-studio.pages.dev).

## Author

Built and maintained by **Prince Modi** — [Portfolio](https://princemodi.vercel.app/) · [GitHub](https://github.com/modiprince508-ctrl)
