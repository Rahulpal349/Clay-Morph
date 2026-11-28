# ClayTools

A soft, tactile, fast collection of **59 free browser-based calculators, unit converters, text utilities, generators, and time tools** built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**.

Every calculation runs 100% locally in the browser with live results, dark mode, local favorites/history persistence, and full SEO metadata (`sitemap.xml`, `robots.txt`, Open Graph, and JSON-LD `WebApplication` + `FAQPage` schemas).

---

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start local development server |
| `npm run build` | Production build check |
| `npm run start` | Run compiled production server |
| `npm run lint` | Run ESLint across the codebase |
| `npm test` | Run Vitest unit tests |

---

## Included Tools (59 Total)

- **Math (8):** Basic Calculator, Scientific Calculator, Percentage Calculator, Percentage Change Calculator, Average Calculator, Ratio Calculator, Fraction Calculator, Square Root Calculator
- **Converters (17):** Length, Distance, Weight, Temperature, Area, Volume, Speed, Time, Data Size (SI & Binary), Currency (live API + offline fallback), Number Base (BigInt binary/octal/decimal/hex), Roman Numeral, Number to Words, Cooking Measurement (density-aware), Time Zone (IANA DST-aware), Pressure, Energy
- **Finance (6):** GST Calculator, EMI Calculator, Simple Interest Calculator, Compound Interest Calculator, SIP Calculator, Salary / Hourly Wage Calculator
- **Time & Dates (7):** Age Calculator, Date Difference Calculator, Days Until Calculator, Stopwatch, Countdown Timer, Pomodoro Timer, World Clock
- **Text Tools (7):** Word Counter, Character Counter, Case Converter, Text Reverser, Remove Duplicate Lines, Lorem Ipsum Generator, Text to Slug Converter
- **Generators (8):** Password Generator, Random Number Generator, Random Name Picker, Dice Roller, Coin Flip, QR Code Generator (PNG/SVG), Color Picker / Hex to RGB, UUID Generator
- **Health (2):** BMI Calculator, Calorie Calculator
- **Everyday Helpers (4):** Tip Calculator, Discount Calculator, Fuel Cost Calculator, Unit Price Comparison

---

## Project Structure

```text
src/
├── app/                     # Next.js App Router pages, sitemap.xml, robots.txt, icon
├── config/
│   ├── site.config.ts       # Brand metadata & configurable ad slot visibility
│   ├── categories.config.ts # Category definitions & pastel clay color tokens
│   ├── tools.config.ts      # Central tools registry (single source of truth)
│   └── registry/            # Modular registry entries by category
├── components/
│   ├── layout/              # DesktopNavbar, MobileBottomNav, Footer, AdSlot
│   ├── providers/           # ClayProvider (theme, favorites, recent tools, unit system)
│   ├── tools/               # ToolLayout, ToolRenderer & individual tool components
│   └── ui/                  # Reusable claymorphic primitives (ClayCard, ResultCard, etc.)
└── lib/
    ├── calculators/         # Pure tested calculation logic
    ├── __tests__/           # Vitest unit test suites
    ├── format.ts            # IEEE-754 float normalization & number formatting
    ├── validation.ts        # Friendly inline input validation
    ├── units.ts             # Data-driven unit conversion tables & engine
    ├── search.ts            # Client-side fuzzy search engine
    ├── storage.ts           # SSR-safe localStorage helpers
    └── seo.ts               # Open Graph Metadata & JSON-LD schema builders
```

---

## How to Add a New Tool in 5 Steps

1. **Create pure calculation logic** (recommended) in `src/lib/calculators/<my-tool>.ts` and add unit tests in `src/lib/__tests__/<my-tool>.test.ts`.
2. **Build the self-contained client component** in `src/components/tools/<MyTool>.tsx` using `ClayCard`, `InputField`, `UnitSelect`, `ResultCard`, and `AnimatedNumber`.
3. **Export the component as default** (`export default function MyTool() { ... }`).
4. **Add one entry to `TOOLS_REGISTRY`** in `src/config/tools.config.ts` (or a registry slice imported there) with `slug`, `name`, `description`, `category`, `icon`, `color`, `keywords`, `component: () => import("@/components/tools/<MyTool>")`, `howItWorks`, `formula`, and `faqs`.
5. **Run verification**: run `npm test` and `npm run build` — the Home page, Category page, Instant Search, Related Tools, Sitemap, and `/tools/<slug>` route update automatically!
