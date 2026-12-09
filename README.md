# Akure HandiConnect

Frontend application for **Akure HandiConnect**, a local services marketplace connecting households and businesses with trusted, verified artisans in Akure, Ondo State, Nigeria.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (v4 with Turbopack engine)
- **Linting:** ESLint 9 (Flat Config with `eslint-config-next`)
- **Package Manager:** npm

## Project Structure

```text
akurehandi-connect/
├── public/
│   ├── images/              # Static raster and vector images
│   └── icons/               # Brand and UI icons
├── src/
│   ├── app/                 # Next.js App Router (pages, layouts, globals.css)
│   │   ├── favicon.ico
│   │   ├── globals.css      # Brand theme tokens and Tailwind CSS imports
│   │   ├── layout.tsx       # Root layout and metadata
│   │   └── page.tsx         # Initial entry page
│   ├── components/          # Reusable UI components
│   ├── features/            # Feature-sliced modules (artisans, bookings, reviews)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions and shared clients
│   └── types/               # TypeScript interfaces and global type definitions
├── .env.example             # Safe environment variable placeholders
├── .gitignore               # Git ignored patterns
├── AGENTS.md                # AI agent guidance for Next.js conventions
├── eslint.config.mjs        # ESLint flat configuration
├── next.config.ts           # Next.js compiler and bundler options
├── package.json             # Project dependencies and npm scripts
├── tsconfig.json            # TypeScript compiler configuration with @/* path alias
└── README.md
```

## Brand Identity & Colors

Visual identity color tokens are centralized as CSS custom properties in `src/app/globals.css`:

- **Deep Navy Blue** (`--brand-navy: #0A192F`): Primary text, trust, and contrast.
- **Brand Orange** (`--brand-orange: #EA580C`): HandiConnect signature accent.
- **Light Neutrals** (`--brand-white: #FFFFFF`, `--brand-neutral-bg: #F8FAFC`, `--brand-neutral-border: #E2E8F0`): Clean, accessible backgrounds and surfaces.
- **Verification Green** (`--brand-success: #16A34A`): Strictly reserved for verified badges and success statuses.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment
Copy the example environment file:
```bash
cp .env.example .env.local
```

### 3. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Code Quality & Build Checks
```bash
# Run ESLint
npm run lint

# Run production build
npm run build
```
