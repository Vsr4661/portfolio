import type { Category, Project } from "@/lib/types";

/**
 * Single source of truth for every project card, row and case study.
 * Every statement here was checked against the linked repository source,
 * the live deployment, or the Crio portfolio record (see `sources`).
 */

export const categories: Category[] = [
  {
    id: "featured",
    title: "Featured Projects",
    description: "Selected software engineering work.",
  },
  {
    id: "frontend",
    title: "Frontend Projects",
    description: "Interfaces, routing and client-side state.",
  },
  {
    id: "full-stack",
    title: "Full-Stack Projects",
    description: "Server, API and database work.",
  },
  {
    id: "mobile",
    title: "Mobile Projects",
    description: "React Native and Expo.",
  },
];

export const projects: Project[] = [
  {
    "slug": "sweety",
    "title": "Sweety",
    "tagline": "A full-stack blood glucose journal with secure accounts, daily readings and interactive reports.",
    "summary": "Sweety is a full-stack glucose tracking application with a React interface, Express REST API and PostgreSQL database. Users can record up to four daily readings, manage their history, and explore daily and monthly trends with a responsive dashboard.",
    "kind": "Full-stack web app",
    "date": "Dec 2026",
    "categories": [
      "featured",
      "full-stack"
    ],
    "stack": [
      "React",
      "Node.js",
      "Express",
      "PostgreSQL",
      "JavaScript",
      "Vite",
      "Recharts",
      "JWT",
      "Docker Compose",
      "Playwright"
    ],
    "status": "Completed — runs locally",
    "repo": "https://github.com/Vsr4661/sweety-glucose-tracker",
    "linkNotes": [
      "The repository includes local setup instructions, a demo seed and automated tests. Screenshots use synthetic demo data; this is a project demonstration, not a medical product."
    ],
    "screenshots": [
      {
        "src": "/projects/sweety/02-dashboard.webp",
        "alt": "Sweety dashboard showing daily glucose average, four reading slots and trend chart.",
        "width": 1440,
        "height": 1554,
        "device": "desktop",
        "caption": "Dashboard: daily average, reading slots and trend"
      },
      {
        "src": "/projects/sweety/03-add-reading.webp",
        "alt": "Reading form with a date, time-slot selector and glucose value.",
        "width": 1440,
        "height": 1050,
        "device": "desktop",
        "caption": "Add reading: date, slot and glucose value"
      },
      {
        "src": "/projects/sweety/04-month-to-date-report.webp",
        "alt": "Monthly report with daily glucose trend and summary metrics.",
        "width": 1440,
        "height": 1050,
        "device": "desktop",
        "caption": "Month-to-date report"
      },
      {
        "src": "/projects/sweety/06-previous-month-report.webp",
        "alt": "Previous calendar month report showing glucose summary and trend.",
        "width": 1440,
        "height": 1050,
        "device": "desktop",
        "caption": "Previous-month report"
      },
      {
        "src": "/projects/sweety/05-mobile.webp",
        "alt": "Sweety dashboard adapted to a mobile screen.",
        "width": 390,
        "height": 844,
        "device": "mobile",
        "caption": "Responsive mobile dashboard"
      },
      {
        "src": "/projects/sweety/01-login.webp",
        "alt": "Sweety sign-in page with demo account access.",
        "width": 1440,
        "height": 1050,
        "device": "desktop",
        "caption": "Sign-in and demo access"
      }
    ],
    "purpose": "Build a complete, tested health-journal application with a clear dashboard, secure account-scoped data and reliable reports.",
    "goals": [
      "Make adding and managing readings straightforward on desktop and mobile.",
      "Enforce one reading per daily slot at both API and database levels.",
      "Keep each account’s readings private.",
      "Provide reliable daily, month-to-date and previous-month reports."
    ],
    "features": [
      {
        "title": "Responsive dashboard",
        "detail": "Daily average, four reading slots, trend visualizations and accessible keyboard controls."
      },
      {
        "title": "Account authentication",
        "detail": "Registration, login and logout using bcrypt hashing and signed HTTP-only JWT cookies."
      },
      {
        "title": "Reading management",
        "detail": "Create, edit and delete readings with server-side validation, pagination and account ownership checks."
      },
      {
        "title": "Reporting",
        "detail": "Daily, month-to-date and previous-month summaries with minimum, maximum, count and average, plus charts."
      },
      {
        "title": "Testing and local setup",
        "detail": "11 backend tests, browser smoke testing, repeatable demo seed and Docker Compose for PostgreSQL."
      }
    ],
    "architecture": {
      "summary": "React and Vite serve the UI; Express exposes JSON REST endpoints and uses parameterized node-postgres queries. PostgreSQL validates uniqueness and ownership-linked relationships.",
      "flow": [
        "React + Vite → Express REST API",
        "Authentication → bcrypt + signed HTTP-only session cookie",
        "Reading CRUD + date-range reports → parameterized SQL → PostgreSQL",
        "Node test runner + Supertest + PGlite; Playwright browser smoke test"
      ]
    },
    "challenges": [
      {
        "problem": "Concurrent submissions must not exceed four daily slots or duplicate a slot.",
        "solution": "Use four valid slot values and a PostgreSQL unique constraint on user, date and slot, with API validation."
      },
      {
        "problem": "Readings must be isolated across accounts.",
        "solution": "Scope reading, update, delete and report queries to the authenticated user."
      },
      {
        "problem": "Daily and monthly summaries have tricky date boundaries.",
        "solution": "Use the application time zone and explicit inclusive calendar ranges; test month/year transitions and leap years."
      }
    ],
    "demonstrates": [
      "End-to-end React, Express and PostgreSQL development",
      "Secure authentication, relational constraints and parameterized SQL",
      "Responsive dashboards and data visualization with Recharts",
      "Automated API and browser testing, repeatable developer setup"
    ],
    "improvements": [
      "Add login throttling, password recovery and session revocation.",
      "Add continuous integration using a standalone PostgreSQL service and more frontend component tests."
    ],
    "sources": [
      {
        "label": "Repository and setup guide",
        "href": "https://github.com/Vsr4661/sweety-glucose-tracker"
      },
      {
        "label": "Original application screenshots",
        "href": "https://github.com/Vsr4661/sweety-glucose-tracker/tree/main/docs/screenshots"
      }
    ],
    "missing": []
  },
  {
    slug: "overfit",
    title: "Overfit",
    tagline: "A full-stack streetwear store with real checkout, print-on-demand fulfilment and an admin panel.",
    summary:
      "Overfit is the storefront for an oversized-streetwear brand, built with Next.js, Prisma and TypeScript. Customers browse, pay through Razorpay and track their orders; products are printed on demand by Printrove; and an admin panel manages orders, products and discount codes.",
    kind: "Full-stack web app",
    date: "May – Oct 2026",
    categories: ["featured", "full-stack"],
    stack: ["Next.js 14", "TypeScript", "Prisma", "PostgreSQL", "Tailwind CSS", "Razorpay", "Printrove API", "Resend", "Zod", "Node test runner"],
    status: "Live on Vercel",
    live: "https://overfit-tau.vercel.app/",
    repo: "https://github.com/Vsr4661/overfit-ecpmmerce",
    linkNotes: [
      "The live demo runs on Vercel with Neon Postgres and the sample catalogue. Checkout is closed there until Razorpay keys are added, so you can browse and fill a cart but not place an order.",
      "A team project with two collaborators. Per the commit history, I built the October 2026 rebuild: database, checkout, authentication, admin panel, discount codes, order emails, webhooks and tests.",
      "Checkout, order and admin screenshots are from a local run in test mode (no real payment) with the sample catalogue, whose product photos come from Unsplash. The order shown is a test order.",
    ],
    screenshots: [
      {
        src: "/projects/overfit/home.jpg",
        alt: "Overfit home page with a free-shipping banner, the headline 'Made to hang loose.' with 'loose' in orange, Shop the drop and T-shirts buttons, and a featured product photo of dark denim jeans priced at ₹2,899.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Home page",
      },
      {
        src: "/projects/overfit/shop.jpg",
        alt: "Shop All page with category filters (T-shirts, Outerwear, Hoodies, Sweatshirts, Bottomwear) showing product counts, a search box, size and sort selects, and a grid of product cards with prices.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Shop: categories, search, size filter and sorting",
      },
      {
        src: "/projects/overfit/product.jpg",
        alt: "Product page for the Signature Heavy Tee at ₹1,299 with a photo gallery, size buttons S to XL, a quantity stepper, an orange Add to cart button and expandable Details, Fit and Shipping sections.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Product page with size selection",
      },
      {
        src: "/projects/overfit/cart.jpg",
        alt: "Cart with one tee in size M, a quantity stepper, and a summary showing a free-shipping progress bar, ₹99 shipping and a ₹1,398 total.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Cart with a free-shipping progress bar",
      },
      {
        src: "/projects/overfit/checkout.jpg",
        alt: "Checkout with a test-mode notice, contact and delivery address fields, and an order summary with the WELCOME10 code applied, a ₹379 discount, free shipping and a ₹3,419 total.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Checkout with a discount code (test mode)",
      },
      {
        src: "/projects/overfit/order.jpg",
        alt: "Order confirmation for order OVR-261016-57EEF7 with a four-step timeline (Confirmed, Printed & packed, Shipped, Delivered), the delivery address and the ordered items.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Order page with a status timeline",
      },
      {
        src: "/projects/overfit/admin.jpg",
        alt: "Admin dashboard with 30-day revenue, paid orders, average order value and orders to fulfil, plus a recent paid order.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Admin dashboard",
      },
      {
        src: "/projects/overfit/admin-orders.jpg",
        alt: "Admin orders table with filters for To fulfil, All, Shipped, Unpaid and Cancelled, and a paid order with a status selector.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Admin: orders and status updates",
      },
      {
        src: "/projects/overfit/admin-discounts.jpg",
        alt: "Admin discount codes form with code, type, percent, minimum order, maximum uses and expiry, and a live WELCOME10 code for 10% off.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Admin: discount codes",
      },
      {
        src: "/projects/overfit/home-mobile.jpg",
        alt: "Overfit home page on a phone with a menu button, the logo, the cart icon and the 'Made to hang loose.' headline.",
        width: 780,
        height: 1688,
        device: "mobile",
        caption: "Mobile layout",
      },
    ],
    purpose:
      "Build a store that can take real orders end to end: catalogue, cart, online payment, print-on-demand fulfilment, customer emails and order tracking, plus the admin tools to run it.",
    goals: [
      "Never trust prices, discounts or stock sent by the browser.",
      "Record each payment exactly once, even when the browser callback and the payment webhook both arrive.",
      "Sync products from Printrove and send paid orders to it for printing and shipping.",
      "Let customers track an order without needing an account.",
      "Give the owner an admin panel for orders, products, customers and discount codes.",
    ],
    features: [
      { title: "Storefront", detail: "Home, shop with category filters, search, size filter and sorting, product pages with size selection, and a cart stored in localStorage." },
      { title: "Razorpay checkout", detail: "The server re-prices every line from the database, creates a pending order and a Razorpay order, then verifies Razorpay's signature before marking it paid. A webhook does the same as a backup if the customer closes the tab." },
      { title: "Test mode", detail: "Without Razorpay keys, checkout marks orders as paid without charging so the whole flow can be tried locally. Test mode is disabled in production." },
      { title: "Discount codes", detail: "Percent (up to 90%) or fixed-rupee codes with an optional minimum order, usage limit and expiry. The server re-validates the code when the order is placed and counts a use only after payment." },
      { title: "Printrove print-on-demand", detail: "Import the Printrove product library with a markup, send paid orders for fulfilment automatically or with one click, and update orders to Shipped or Delivered from Printrove's webhook." },
      { title: "Order tracking and emails", detail: "Customers open an order through a signed link or by entering the order number and email at /track. Confirmation and shipping emails go out through Resend." },
      { title: "Admin panel", detail: "A dashboard with revenue and orders to fulfil, plus orders, products, customers, discount codes and settings, behind an admin-only session." },
    ],
    architecture: {
      summary:
        "A Next.js 14 App Router app. Store pages and admin pages read from PostgreSQL through Prisma, API routes handle checkout, auth, discounts and webhooks, and middleware protects the admin area. External services are Razorpay for payments, Printrove for fulfilment and Resend for email.",
      flow: [
        "Cart (localStorage) → POST /api/checkout → server re-prices → PENDING order + Razorpay order",
        "Razorpay payment → /api/checkout/verify or /api/webhooks/razorpay → signature check → PAID (once)",
        "PAID → stock decremented, discount use counted, confirmation email",
        "Paid order → Printrove fulfilment → Printrove webhook → Shipped / Delivered",
        "middleware.ts → admin pages require a signed admin session cookie",
      ],
    },
    challenges: [
      {
        problem: "A shopper could edit prices or discounts in the browser before checkout.",
        solution: "Ignore client prices: the server reloads every product, checks size and stock, and re-validates the discount code before creating the order.",
      },
      {
        problem: "The payment callback and the Razorpay webhook can both report the same payment, which could take stock or count a discount twice.",
        solution: "Mark the order paid with a conditional update (only while it is still PENDING) inside a transaction, so only the first report decrements stock and counts the code.",
      },
      {
        problem: "Order pages must not be viewable by guessing an order ID.",
        solution: "Orders open only through an HMAC-signed link bound to that order, or with the order number plus the matching email.",
      },
      {
        problem: "Webhooks could be forged or replayed.",
        solution: "Verify each webhook's HMAC signature with a constant-time comparison, and record processed Printrove event IDs so repeats are ignored.",
      },
      {
        problem: "Login and discount-code guessing could be brute-forced.",
        solution: "Rate-limit the login and discount-validation endpoints per IP.",
      },
    ],
    demonstrates: [
      "Full-stack Next.js with API routes, middleware and Prisma",
      "Payment integration with server-side price checks and signature verification",
      "Idempotent order handling with database transactions",
      "Integrating third-party APIs and webhooks (Razorpay, Printrove, Resend)",
      "Unit tests for pricing, discounts, signatures and sessions: 17 tests, all passing",
    ],
    improvements: [
      "Add Razorpay keys, the Razorpay webhook and Resend so checkout and order emails work live.",
      "Replace the in-memory rate limiter with Redis so limits hold across server instances.",
      "Add end-to-end tests for the checkout and admin flows.",
    ],
    sources: [
      { label: "Repository source", href: "https://github.com/Vsr4661/overfit-ecpmmerce" },
      { label: "Live deployment", href: "https://overfit-tau.vercel.app/" },
    ],
    missing: [
      "Swap the sample catalogue for your real Printrove products once synced.",
      "Your own notes on challenges faced and lessons learned.",
    ],
  },
  {
    slug: "fittrack",
    title: "FitTrack",
    tagline: "A social fitness tracker: log workouts, track progress and train with friends, with real-time updates.",
    summary:
      "FitTrack is a full-stack TypeScript app: a React Native (Expo) client and a Node.js/Express API backed by PostgreSQL and Redis. Users log strength and cardio workouts, follow progress and personal records, and see friends' workouts, likes and comments arrive live over Socket.IO.",
    kind: "Full-stack mobile app",
    date: "Oct 2026 – present",
    categories: ["featured", "full-stack", "mobile"],
    stack: ["React Native", "Expo", "Node.js", "Express", "PostgreSQL", "Prisma", "Redis", "Socket.IO", "TypeScript", "TanStack Query", "Zustand", "Jest"],
    status: "In active development",
    repo: "https://github.com/Vsr4661/fittrack",
    linkNotes: [
      "Not deployed yet: deployment is planned for a later phase. The app runs on the iOS Simulator or Expo Go, and the API runs locally with Docker Compose.",
      "Screenshots were captured on the iOS Simulator in Expo Go with demo data. The blue gear is Expo Go's developer menu, not part of the app.",
    ],
    cover: {
      src: "/projects/fittrack/cover.jpg",
      alt: "Three FitTrack screens side by side: the active workout logger for a push day, the home dashboard with a day streak and weekly goal ring, and the progress screen with a weekly volume chart and personal records.",
      width: 1600,
      height: 1000,
      device: "desktop",
      caption: "Workout logger, home dashboard and progress (real screens, composed)",
    },
    screenshots: [
      {
        src: "/projects/fittrack/home.jpg",
        alt: "FitTrack home dashboard with a greeting, a one-day streak card, a 3 of 4 weekly goal ring, a Resume workout button, Progress and Leaderboard shortcuts and recent workouts.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "Home: streak and weekly goal ring",
      },
      {
        src: "/projects/fittrack/logger.jpg",
        alt: "Active workout logger for 'Push day' with a privacy selector (Everyone, Followers, Only me), bench press sets with a warmup row and completed checkmarks, and a rest timer above the Finish workout button.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "Logger: sets, warmups and rest timer",
      },
      {
        src: "/projects/fittrack/progress.jpg",
        alt: "Progress screen with totals for workouts, volume and workouts per week, a 12-week weekly volume bar chart, and a list of personal records with a 'New' badge on bench press.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "Progress: 12-week chart and records",
      },
      {
        src: "/projects/fittrack/new-pr.jpg",
        alt: "Workout detail showing a 'New personal record! Bench Press: 90 kg × 5' banner with confetti, workout stats and the set list.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "New personal record celebration",
      },
      {
        src: "/projects/fittrack/leaderboard.jpg",
        alt: "Leaderboard for the last 7 days by volume, with a podium for the top three and a ranked list of followed users; the current user is third.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "Leaderboard: you vs people you follow",
      },
      {
        src: "/projects/fittrack/feed.jpg",
        alt: "Social feed of followed users' workouts with likes and comments, and an orange 'New workouts' pill at the top.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "Feed with a live 'New workouts' pill",
      },
      {
        src: "/projects/fittrack/home-dark.jpg",
        alt: "FitTrack home dashboard in dark mode.",
        width: 600,
        height: 1304,
        device: "mobile",
        caption: "Dark mode",
      },
    ],
    purpose:
      "Build a production-style fitness app end to end — mobile client, API, database, caching, real-time events, tests and CI — with the security and correctness details a real product needs.",
    goals: [
      "Make logging fast and safe to use mid-set, even if the app is killed.",
      "Show progress, streaks and personal records that are correct across time zones.",
      "Add social features without ever leaking private workouts.",
      "Push live updates without making the app depend on them.",
      "Back the critical rules with automated tests in CI.",
    ],
    features: [
      { title: "Workout logging", detail: "Strength sets (weight × reps) with warmups and cardio sets (distance + time), large touch targets, haptics, swipe to delete, and per-workout privacy (Everyone, Followers, Only me)." },
      { title: "Crash-safe drafts and rest timer", detail: "The in-progress workout is saved on the device with versioned migrations, and the rest timer stores an end time so it survives backgrounding." },
      { title: "Progress and records", detail: "Day streak and weekly goal ring computed on the device in the user's time zone, a 12-week volume chart, and personal records with a confetti celebration only for a genuine new record." },
      { title: "Leaderboard", detail: "You vs people you follow over rolling 7 or 30 days, by volume or workout count." },
      { title: "Social", detail: "Follows, a feed, likes, comments and user search, all filtered by the same visibility rule." },
      { title: "Real-time updates", detail: "Socket.IO pushes live likes and comments, notification toasts and a 'New workouts' pill in the feed." },
      { title: "Authentication", detail: "JWT access tokens with rotating refresh tokens, reuse detection, argon2 password hashing, secure on-device token storage and rate-limited auth routes." },
      { title: "Design system and accessibility", detail: "Tokens, light/dark/system themes, the Inter typeface, Dynamic Type, Reduce Motion and screen-reader support." },
    ],
    architecture: {
      summary:
        "An npm-workspaces monorepo. The Expo app uses TanStack Query for server state and Zustand for client state. The Express 5 API is organised by module (auth, users, workouts, social, stats), validates input with Zod, stores data in PostgreSQL through Prisma, and uses Redis for caching and rate limiting. Socket.IO shares the REST token check.",
      flow: [
        "Expo app → axios (refresh interceptor) → Express 5 API",
        "API modules: auth · users · workouts · social · stats",
        "Prisma → PostgreSQL 17   |   Redis 7 → cache + rate limits",
        "Socket.IO → 'something changed' hints → app refetches via REST",
        "GitHub Actions → typecheck, build and test both apps on every push",
      ],
    },
    challenges: [
      {
        problem: "Private workouts must stay hidden in every list, count, detail page, like, comment, leaderboard and live event.",
        solution: "One visibleTo(viewerId) Prisma where-fragment used everywhere; hidden workouts return 404 rather than 403 so their existence isn't leaked.",
      },
      {
        problem: "A stolen refresh token could keep a session alive indefinitely.",
        solution: "Rotate the refresh token on every use, store tokens hashed, and revoke the whole token family when an old token is replayed.",
      },
      {
        problem: "Real-time events can be missed while a phone is offline, and your own actions echo back to you.",
        solution: "Treat socket events as hints and REST as the source of truth: refetch on reconnect, and set like counts from the server's absolute value instead of adding 1.",
      },
      {
        problem: "A socket connection could outlive a revoked or expired session.",
        solution: "Reuse the REST token check in the handshake and disconnect the socket when its access token expires.",
      },
      {
        problem: "Personal records need the heaviest set per exercise, with ties resolved consistently.",
        solution: "A single Postgres DISTINCT ON query, tie-broken by reps and then the earliest date, so repeating a record isn't counted as new.",
      },
    ],
    demonstrates: [
      "End-to-end TypeScript across a React Native client and a Node.js API",
      "Relational data modelling and migrations with Prisma and PostgreSQL",
      "Secure authentication with token rotation and reuse detection",
      "Real-time features with Socket.IO and a cache-consistent client",
      "Automated testing: 99 server and 93 mobile tests, run in CI on every push",
    ],
    improvements: [
      "Photo uploads to S3 with pre-signed URLs (planned).",
      "Push notifications with Expo Push (planned).",
      "Deployment of the API and a public build of the app (planned).",
      "Timed exercises such as planks, and records for bodyweight and cardio.",
      "Verify on Android devices and add tablet layouts.",
    ],
    sources: [
      { label: "Repository source", href: "https://github.com/Vsr4661/fittrack" },
      { label: "CI runs", href: "https://github.com/Vsr4661/fittrack/actions/workflows/ci.yml" },
    ],
    missing: [
      "Add the live/deployed URL once the API and app are deployed.",
      "Your own notes on challenges faced and lessons learned.",
    ],
  },
  {
    slug: "routecast",
    title: "RouteCast",
    tagline: "A React + Django app that picks the safest truck route from forecast weather, load weight and travel time.",
    summary:
      "RouteCast plans three route options for a truck trip, reads the weather forecast at the time the truck will actually reach each checkpoint, scores the risk with load-aware rules, and recommends a route. A 0–48 hour heatmap shows how conditions along the corridor change.",
    kind: "Full-stack web app",
    date: "Oct 2026",
    categories: ["full-stack", "featured"],
    stack: ["React 18", "Django 5", "MapLibre GL", "TypeScript", "Python", "Django REST Framework", "Vite", "OSRM", "Open-Meteo", "Docker", "Render"],
    status: "Live on Render",
    live: "https://routecast-8pwa.onrender.com/",
    repo: "https://github.com/Vsr4661/weather-aware-truck-routing",
    linkNotes: [
      "Hosted on Render's free plan: the first visit after about 15 idle minutes takes 30–60 seconds while the server wakes up.",
      "Built to a written specification. Routing uses the public OSRM car profile adjusted for truck speeds, so truck-specific restrictions such as bridge heights are not modelled.",
    ],
    screenshots: [
      {
        src: "/projects/routecast/heatmap.jpg",
        alt: "RouteCast planning a Chicago to Denver trip: three routes drawn on a map of the central United States, a weather-risk heatmap along the corridor, truck markers on each route, and a forecast slider set to 18 hours after departure.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Corridor heatmap, scrubbed to departure +18 h; trucks move along each route",
      },
      {
        src: "/projects/routecast/routes.jpg",
        alt: "RouteCast trip form with origin, destination, departure, load weight and checkpoint spacing, a recommendation panel for Route A via I-80, and route cards comparing distance, driving time, stops and arrival.",
        width: 1600,
        height: 1000,
        device: "desktop",
        caption: "Three route options with a recommendation and per-route risk summary",
      },
      {
        src: "/projects/routecast/mobile.jpg",
        alt: "RouteCast on a phone-sized screen showing the recommended route, three stacked route cards, a 'leave later' risk chart and the first weather checkpoints.",
        width: 780,
        height: 1688,
        device: "mobile",
        caption: "Mobile: route cards, departure-delay chart and checkpoints",
      },
    ],
    purpose:
      "Help a truck driver choose between route options by combining weather forecasts at each point of the trip with load weight and travel time, and explain why one route is recommended.",
    goals: [
      "Offer three distinct route options for any trip.",
      "Read the forecast at each checkpoint for the truck's estimated arrival time, not the departure time.",
      "Score risk from wind, rain and snow thresholds, escalated by load weight.",
      "Recommend a route and say which criterion decided it.",
      "Show routes, checkpoints, risk and a time-based heatmap on an interactive map.",
    ],
    features: [
      { title: "Three route options", detail: "Uses OSRM alternatives; when fewer than three come back, extra candidates are forced through offset via-points and filtered for overlap, detour length and loops." },
      { title: "Weather at the truck's ETA", detail: "Checkpoints every 10, 25 or 50 miles. Each ETA comes from a truck timeline with a 65 mph cap and optional hours-of-service breaks, and the forecast is read for that hour." },
      { title: "Load-aware risk rules", detail: "Wind, rain and snow thresholds produce a level from Low to No Travel; heavier loads escalate high-wind levels. Implemented as pure, tested functions." },
      { title: "Explained recommendation", detail: "Routes are ranked by No Travel, Severe and High miles, average risk, then travel time, with tolerances so tiny risk differences don't justify long detours. The UI states the deciding criterion." },
      { title: "Corridor heatmap", detail: "49 hourly frames (0–48 h) for Risk, Wind, Gusts, Rain and Snow, with play and scrub controls and trucks that move along each route." },
      { title: "Place search", detail: "Autocomplete backed by Photon, with a Nominatim fallback." },
      { title: "Departure advice", detail: "Suggests leaving later when that reduces High, Severe or No Travel miles." },
      { title: "Responsive, themed UI", detail: "Follows the system light or dark theme, with a dedicated mobile layout." },
    ],
    architecture: {
      summary:
        "A Vite + React + TypeScript front end talks to a stateless Django REST Framework API. The API calls OSRM for routes, Open-Meteo for forecasts (with a MET Norway fallback) and Photon/Nominatim for geocoding, caching responses in a shared file cache. One Docker image serves both, deployed on Render.",
      flow: [
        "TripForm → POST /api/plan → planner.build_plan",
        "routing.get_route_options → OSRM (+ via-point alternatives)",
        "timeline.build_timeline → truck ETAs and HOS stops",
        "weather.fetch_hourly → Open-Meteo, MET Norway fallback",
        "risk.assess → recommendation.recommend → ranked routes",
        "MapView → POST /api/heatmap → corridor grid × 49 hours",
      ],
    },
    challenges: [
      {
        problem: "The public OSRM server often returns only one or two alternatives, but the product needs three distinct routes.",
        solution: "Generate extra candidates through via-points offset from the fastest route, then reject ones that overlap more than 80%, detour more than 1.6×, or double back.",
      },
      {
        problem: "On shared free hosting, other apps on the same IP can exhaust Open-Meteo's free quota.",
        solution: "Fall back automatically to MET Norway for 10 minutes, converting its units and precipitation buckets to match Open-Meteo's.",
      },
      {
        problem: "Updating map geometry for every forecast hour made scrubbing the 48-hour heatmap slow.",
        solution: "Paint each hour into a small canvas on a regular Web-Mercator grid, pre-render frames when idle, and swap a single image source while scrubbing.",
      },
      {
        problem: "Route labels stacked on top of each other where routes share a corridor.",
        solution: "Adjusted label placement so labels stay separate on shared stretches (commit 'Map: keep route labels from stacking').",
      },
    ],
    demonstrates: [
      "Designing a REST API in Django and consuming it from a typed React client",
      "Integrating and caching several third-party APIs, with graceful fallback",
      "Turning a written rules table into tested, pure functions (55 backend tests)",
      "Interactive WebGL mapping and performance work with MapLibre GL",
      "Containerised deployment with Docker on Render",
    ],
    improvements: [
      "Use a truck-aware router (for example OpenRouteService driving-hgv) to respect height and hazmat restrictions.",
      "Add a paid weather key or self-hosted OSRM for heavier use.",
      "Add the walkthrough video link to the README.",
    ],
    sources: [
      { label: "Repository source", href: "https://github.com/Vsr4661/weather-aware-truck-routing" },
      { label: "Live deployment", href: "https://routecast-8pwa.onrender.com/" },
    ],
    missing: [
      "README says 50 tests; the suite currently has 55 (all passing) — update the README.",
      "Optional: a Loom walkthrough link (README placeholder).",
      "Your own notes on challenges faced and lessons learned.",
    ],
  },
];
