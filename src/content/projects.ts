export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  role: string;
  tagline: string;
  description: string[];
  stack: string[];
  features: string[];
  metrics?: { label: string; value: string }[];
  thumbnail?: string;
  gallery?: string[];
  liveUrl?: string;
  repoUrl?: string;
  /** Short badge for work that stands apart, e.g. a product I built and shipped myself. */
  highlight?: string;
  /** Accent used for the generative cover when there is no thumbnail. */
  cover: { from: string; to: string };
};

export const projects: Project[] = [
  {
    slug: "makitro",
    index: "01",
    title: "Makitro",
    kind: "macOS Menu-Bar App",
    year: "2026",
    role: "Creator: design, native app, website and release",
    tagline:
      "Replace a menu bar full of apps with one: clipboard history, screenshots, a window switcher, monitor controls and four more tools in one native Mac app.",
    description: [
      "Makitro replaces a menu bar full of single-purpose apps with one small, native toolkit. Eight tools live behind one icon: clipboard history, screenshots with annotation, a colour picker, external-monitor controls, a scroll reverser for mice, keyboard cleaning, keep-awake and an ⌥Tab window switcher. Every tool has its own switch, and a tool that's off runs nothing and never asks for a permission. It's free for 14 days, then a one-time licence with no subscription.",
      "This one is mine from idea to release: I designed it, wrote the native macOS app, and ship it myself as a notarized DMG and a Homebrew cask. The app is SwiftUI with AppKit and CoreGraphics underneath for system integration, GRDB for local history and Sparkle for updates. It's private by design: no account, no analytics, history stays out of Time Machine, and licences are verified offline. The marketing site is Next.js, with a Cloudflare Worker as the licence server and Paddle for checkout.",
    ],
    stack: [
      "Swift",
      "SwiftUI",
      "AppKit",
      "GRDB",
      "Sparkle",
      "Next.js",
      "Cloudflare Workers",
      "Paddle",
    ],
    features: [
      "Clipboard history for text, links and images: search it, pin snippets, paste the first nine with ⌘1–⌘9",
      "Screenshots of an area, window or screen, with arrows, text, spotlight and pixelate",
      "⌥Tab window switcher across every window of every app, most recent first, with live previews",
      "Brightness, contrast and HiDPI sizes for external monitors, plus a colour picker with no Screen Recording permission",
      "Scroll reverser, keyboard-cleaning lock and keep-awake that survives a closed lid",
      "Local-only: no account, no analytics, offline licence checks; 14-day trial, then pay once",
      "Automatic updates via Sparkle, shipped as a notarized DMG and a Homebrew cask",
    ],
    metrics: [
      { label: "Tools in one app", value: "8" },
      { label: "Downloads", value: "77+" },
      { label: "Download size", value: "6 MB" },
    ],
    thumbnail: "/images/projects/makitro/cover.jpg",
    gallery: [
      "/images/projects/makitro/1.jpg",
      "/images/projects/makitro/2.jpg",
      "/images/projects/makitro/3.jpg",
      "/images/projects/makitro/4.jpg",
      "/images/projects/makitro/5.jpg",
      "/images/projects/makitro/6.jpg",
    ],
    liveUrl: "https://makitro.mdali.dev",
    repoUrl: "https://github.com/itsproali/makitro",
    highlight: "My own product",
    cover: { from: "#6366F1", to: "#1E1B4B" },
  },
  {
    slug: "indoor-travels",
    index: "02",
    title: "Indoor Travels",
    kind: "Travel-Agency SaaS",
    year: "2026",
    role: "Creator: product, full-stack build and launch",
    tagline:
      "Group-tour software for Bangladeshi travel agencies: seat maps, bookings with advances, a ticket for every traveller and each agency's own booking website.",
    description: [
      "Group-tour agencies in Bangladesh still run on notebooks, Excel and WhatsApp. Indoor Travels puts the whole tour in one panel: plan dates, packages, transport, hotels and costs; sell seats from a per-bus seat map that can't double-book; take advances in bKash, Nagad, bank or cash; issue every confirmed traveller a QR ticket; and see each tour's profit before the first seat is sold.",
      "Every agency also gets its own website on a subdomain, filled from its tours, where travellers browse, pick a package and book online. It's a multi-tenant SaaS I built end to end as a Turborepo monorepo: a static Next.js landing site in Bangla and English, a Next.js tenant site that resolves the agency from the subdomain, a Vite + React panel for the admin, owners and staff with permission-based menus, and a NestJS API on PostgreSQL with Drizzle, Redis and BullMQ for jobs, Socket.IO for live booking updates and Puppeteer for tickets and traveller lists.",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Vite",
      "NestJS",
      "Drizzle",
      "PostgreSQL",
      "Redis",
      "BullMQ",
      "Socket.IO",
      "Puppeteer",
      "Turborepo",
    ],
    features: [
      "Seat maps per bus layout (2+2, 1+2, 2+3 or custom) and hotel rooms by bed, so no seat sells twice",
      "Bookings from the website and the office in one list, searchable by name, phone or booking number",
      "Advances and dues in ৳ via bKash, Nagad, bank or cash, with transaction IDs",
      "QR tickets per traveller with seat, room and boarding point, sent by WhatsApp, PDF or link",
      "Tour P&L: the break-even seat, profit so far and profit at full capacity",
      "A booking website per agency on its own subdomain, editable from the panel",
      "Traveller database, website leads, staff permissions and an activity log",
      "Bangla and English throughout, with plans priced in taka and a 14-day Pro trial",
    ],
    metrics: [
      { label: "Apps in one monorepo", value: "4" },
      { label: "Languages", value: "বাং + EN" },
      { label: "Pro trial", value: "14 days" },
    ],
    thumbnail: "/images/projects/indoortravels/cover.jpg",
    gallery: [
      "/images/projects/indoortravels/1.jpg",
      "/images/projects/indoortravels/2.jpg",
      "/images/projects/indoortravels/3.jpg",
      "/images/projects/indoortravels/4.jpg",
      "/images/projects/indoortravels/5.jpg",
      "/images/projects/indoortravels/6.jpg",
    ],
    liveUrl: "https://indoortravels.com",
    highlight: "My own product",
    cover: { from: "#0F766E", to: "#042F2E" },
  },
  {
    slug: "featdock",
    index: "03",
    title: "Featdock",
    kind: "In-App Engagement SaaS",
    year: "2026",
    role: "Creator: product, full-stack build, SDK and launch",
    tagline:
      "Product tours, a changelog, banners, surveys, a feedback board, bug reports and testimonials for any web app, from one script tag and one dashboard.",
    description: [
      "Small SaaS teams stitch together a tours tool, a feedback board, a bug reporter and a testimonial wall, each with its own script, dashboard and bill. Featdock is all of them in one: eight widgets across Announce (changelog, banners, modals), Guide (tours, surveys), Listen (feature requests, bug reports) and Prove (testimonials). One paste puts them on any site, and the team edits, schedules and targets them from the dashboard without a deploy.",
      "I designed and built the whole product as a Turborepo monorepo: an Express API and BullMQ worker on MongoDB and Redis, a Next.js dashboard and per-project portal with public changelog and feature-request pages, the marketing site, and the embeddable SDK. The SDK's async core stays under 25 KB gzipped and loads each widget only when it shows; widgets render in Shadow DOM so the host site's CSS and theirs never collide, and theme from three CSS variables with automatic dark mode. Every widget shares one targeting engine, one theme and one analytics stream.",
    ],
    stack: [
      "TypeScript",
      "Next.js",
      "React",
      "Express",
      "MongoDB",
      "Redis",
      "BullMQ",
      "TanStack Query",
      "Zod",
      "Turborepo",
      "Paddle",
    ],
    features: [
      "Changelog with an unread badge on your own button, plus a hosted public changelog page",
      "Banners and modals with schedules, frequency caps and delay, scroll, exit, click or event triggers",
      "Product tours pinned to elements, and surveys from NPS to short text",
      "Feature-request board with votes, and bug reports with a screenshot and console errors",
      "Testimonial collection, approval and an embeddable wall of love",
      "One targeting engine for every widget: page, device, user data, events, frequency and schedule",
      "One script tag or npm SDK with identify(), track() and programmatic triggers; guides for WordPress, Webflow, Shopify, Framer and Wix",
    ],
    metrics: [
      { label: "Widgets", value: "8" },
      { label: "Script tags", value: "1" },
      { label: "SDK core, gzipped", value: "<25 KB" },
    ],
    thumbnail: "/images/projects/featdock/cover.jpg",
    gallery: [
      "/images/projects/featdock/1.jpg",
      "/images/projects/featdock/2.jpg",
      "/images/projects/featdock/3.jpg",
      "/images/projects/featdock/4.jpg",
      "/images/projects/featdock/5.jpg",
      "/images/projects/featdock/6.jpg",
    ],
    liveUrl: "https://featdock.com",
    highlight: "Launching soon",
    cover: { from: "#2563EB", to: "#1E1B4B" },
  },
  {
    slug: "vidrush-ai",
    index: "04",
    title: "VidRush AI",
    kind: "AI Video Platform",
    year: "2025—26",
    role: "Frontend Engineer & Team Lead",
    tagline:
      "An AI video platform where anyone can turn a prompt into a finished, on-brand video.",
    description: [
      "VidRush turns text and assets into rendered video at scale. I lead the five-person engineering team behind it, owning sprint planning, technical direction, code review and release quality.",
      "My two biggest contributions were structural. First, a reusable TypeScript + Remotion motion component library that turned every new template from a bespoke build into composition — that took the production catalog from zero to 500+ templates. Second, a re-architecture of the AWS cloud rendering pipeline that cut both render time and render cost in half.",
    ],
    stack: [
      "TypeScript",
      "React",
      "Next.js",
      "Remotion",
      "Node.js",
      "AWS Lambda",
      "S3",
      "FFmpeg",
    ],
    features: [
      "Reusable Remotion motion component library powering every template",
      "500+ production video templates built by composition, not duplication",
      "Distributed AWS rendering pipeline with parallel frame rendering",
      "Browser-based editor with live preview",
      "Team of five: sprint planning, code review, release quality",
    ],
    metrics: [
      { label: "Templates shipped", value: "0 → 500+" },
      { label: "Render time & cost", value: "−50%" },
      { label: "Team led", value: "5 engineers" },
    ],
    liveUrl: "https://vidrush.ai",
    cover: { from: "#FF6A2B", to: "#7C2D12" },
  },
  {
    slug: "one-quality-solutions",
    index: "05",
    title: "One Quality Solutions",
    kind: "Pharmaceutical QA Platform",
    year: "2023—24",
    role: "Frontend Developer",
    tagline:
      "A quality-assurance platform where pharmaceutical companies buy compliance documents, services and training.",
    description: [
      "A commerce and compliance platform tailored to pharmaceutical manufacturers. It blends documentation, automation and regulatory compliance so teams can source what they need to keep products safe and audit-ready.",
      "I built both halves of the product: the customer-facing storefront where buyers search, filter, read and purchase, and the admin dashboard where the catalog and every order is managed.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Material UI",
      "NextAuth",
      "React Query",
      "React Hook Form",
      "Vercel",
    ],
    features: [
      "Searchable, filterable catalog of documents, services and training",
      "Online purchase flow with order history",
      "Free documents readable in-browser",
      "User profile management",
      "Admin CRUD for products plus full order oversight",
    ],
    thumbnail:
      "https://res.cloudinary.com/itsproali/image/upload/v1701538778/Portfolio/projects/qs_full_k7i9ha.png",
    gallery: [
      "https://res.cloudinary.com/itsproali/image/upload/v1701538557/Portfolio/projects/qs_1_qrxxzb.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1701538557/Portfolio/projects/qs_2_ypqels.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1701538556/Portfolio/projects/qs_3_pgmhoq.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1701538556/Portfolio/projects/qs_4_yx62zy.png",
    ],
    liveUrl: "https://www.1qualitysolutions.com/",
    cover: { from: "#2563EB", to: "#0F172A" },
  },
  {
    slug: "mailrapido",
    index: "06",
    title: "Mailrapido",
    kind: "Disposable Email Service",
    year: "2024",
    role: "Full-Stack Developer",
    tagline:
      "Unlimited disposable inboxes — generated instantly or customised, so junk mail never reaches the address that matters.",
    description: [
      "Mailrapido gives you as many throwaway email addresses as you want, either auto-generated or named yourself. Incoming mail lands in a live inbox you can read and clear without ever exposing a real address.",
      "Built full-stack on Next.js with Prisma, a typed data layer end to end, social auth, and Stripe for subscriptions.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Prisma",
      "React Query",
      "Zod",
      "Stripe",
    ],
    features: [
      "Auto-generated or fully customised temporary addresses",
      "Live inbox for incoming mail, readable and deletable",
      "Auth with email/password plus Google, Facebook and X",
      "Stripe subscriptions for premium tiers",
      "Blog and articles for organic acquisition",
    ],
    thumbnail:
      "https://res.cloudinary.com/itsproali/image/upload/v1712820802/Portfolio/projects/mailrapido_full_ez88l2.png",
    gallery: [
      "https://res.cloudinary.com/itsproali/image/upload/v1712820800/Portfolio/projects/mailrapido_1_it1tvz.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1712820800/Portfolio/projects/mailrapido_2_avhaio.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1712820801/Portfolio/projects/mailrapido_3_m8natc.png",
    ],
    liveUrl: "https://mailrapido.com/",
    repoUrl: "https://github.com/itsproali/mailrapido",
    cover: { from: "#10B981", to: "#064E3B" },
  },
  {
    slug: "next-door-bd",
    index: "07",
    title: "Next Door BD",
    kind: "E-commerce",
    year: "2023",
    role: "Full-Stack Developer",
    tagline: "A full electronics storefront with a complete admin back office.",
    description: [
      "An electronics e-commerce site covering the whole loop: browse, search, ask questions, review, order, and track — with an admin side that manages the catalog and moves orders through their lifecycle.",
      "Built on Next.js and TypeScript with Prisma over PostgreSQL, which kept the data layer typed from the schema all the way to the component.",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Node.js",
      "Material UI",
      "React Query",
      "Vercel",
    ],
    features: [
      "Product search and filtering",
      "Customer Q&A on product pages",
      "Ratings and reviews",
      "Order placement and order history",
      "Admin product CRUD and order status management",
    ],
    thumbnail:
      "https://res.cloudinary.com/itsproali/image/upload/v1701537321/Portfolio/projects/nextdoor_full_wedhbl.png",
    gallery: [
      "https://res.cloudinary.com/itsproali/image/upload/v1701537320/Portfolio/projects/nextdoor_1_ky0g2k.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1701537320/Portfolio/projects/nextdoor_2_iexnab.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1701537320/Portfolio/projects/nextdoor_3_njr04w.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1701537319/Portfolio/projects/nextdoor_4_jflkyk.png",
    ],
    liveUrl: "https://nextdoorbd.vercel.app/",
    cover: { from: "#8B5CF6", to: "#2E1065" },
  },
  {
    slug: "jobs-ladder",
    index: "08",
    title: "Job's Ladder",
    kind: "Recruitment Platform",
    year: "2022",
    role: "Full-Stack Developer",
    tagline:
      "A two-sided platform connecting HR teams with job seekers, including task assignment and email.",
    description: [
      "HR posts roles, candidates apply, and the platform carries the relationship further than a job board normally does — HR can assign tasks to candidates and email them directly from inside the product.",
      "Built on the MERN stack with Firebase auth and Nodemailer for transactional mail.",
    ],
    stack: [
      "React",
      "Redux",
      "Node.js",
      "Express",
      "MongoDB",
      "Firebase",
      "Tailwind CSS",
      "Nodemailer",
    ],
    features: [
      "Job posting and application flow",
      "Task assignment from HR to candidates",
      "Transactional email to seekers and employees",
      "Rich profile management: avatar, bio, skills, experience, education",
      "Role-based views for HR and job seekers",
    ],
    thumbnail:
      "https://res.cloudinary.com/itsproali/image/upload/v1702705634/Portfolio/projects/jobs_ladder_full_pomoms.png",
    gallery: [
      "https://res.cloudinary.com/itsproali/image/upload/v1702705635/Portfolio/projects/jobs_ladder_1_ru8gir.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1702705634/Portfolio/projects/jobs_ladder_2_mfwd3g.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1702705634/Portfolio/projects/jobs_ladder_3_ylmxm3.png",
      "https://res.cloudinary.com/itsproali/image/upload/v1702705634/Portfolio/projects/jobs_ladder_4_e75aam.png",
    ],
    liveUrl: "https://job-ledder.web.app/",
    repoUrl: "https://github.com/itsproali/jobs-ladder-client",
    cover: { from: "#F59E0B", to: "#78350F" },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
