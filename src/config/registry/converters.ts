import type { ToolDefinition } from "@/config/tools.config";

export const CONVERTER_TOOLS: ToolDefinition[] = [
  {
    slug: "length-converter",
    name: "Length Converter",
    shortDescription: "Instant mm, cm, m, km, inch, foot, yard & mile conversions",
    description:
      "Convert seamlessly between metric and imperial length units — millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles — with live precision.",
    category: "converters",
    icon: "📏",
    color: "green",
    keywords: ["length", "unit converter", "cm to inches", "feet to meters", "km to miles", "mm", "cm", "inch", "foot"],
    popular: true,
    component: () => import("@/components/tools/LengthConverter"),
    howItWorks: [
      "Type any non-negative length value — results update live with every keystroke.",
      "Choose your From and To units, or tap Swap to reverse direction instantly.",
      "Tap any tile in the All Length Units grid below to switch target units.",
    ],
    formula: {
      title: "Base-Meter Conversion",
      expression: "Output = Input × (From Factor in m ÷ To Factor in m)",
      notes: "Exact international factors: 1 in = 0.0254 m, 1 ft = 0.3048 m, 1 yd = 0.9144 m, 1 mi = 1,609.344 m.",
    },
    faqs: [
      {
        question: "Are conversions between inches, feet, and centimeters exact?",
        answer: "Yes. Under the 1959 International Yard and Pound Agreement, 1 inch equals exactly 2.54 cm.",
      },
      {
        question: "Will the converter remember my preferred units?",
        answer: "Yes — your last selected From and To units are saved locally in localStorage.",
      },
      {
        question: "Can I view all 8 length units at once?",
        answer: "Yes, all 8 units appear simultaneously below the main result.",
      },
    ],
    relatedSlugs: ["distance-converter", "area-converter", "bmi-calculator"],
  },
  {
    slug: "distance-converter",
    name: "Distance Converter",
    shortDescription: "Convert km, miles, nautical miles, meters, yards & feet",
    description:
      "Convert travel, running, aviation, and maritime distances between kilometers, miles, nautical miles, meters, yards, and feet.",
    category: "converters",
    icon: "🛣️",
    color: "green",
    keywords: ["distance", "km to miles", "nautical miles", "marathon", "running"],
    component: () => import("@/components/tools/DistanceConverter"),
    howItWorks: [
      "Type any distance value to see instant conversions across all 6 distance units.",
      "Use quick pairs like km → mi or nmi → km for common travel conversions.",
    ],
    formula: {
      title: "International Distance Standards",
      expression: "1 mi = 1,609.344 m   |   1 nmi = 1,852 m",
    },
    faqs: [
      {
        question: "What is a nautical mile (nmi)?",
        answer: "Used in aviation and marine navigation, 1 international nautical mile is defined as exactly 1,852 meters (~1.1508 statute miles).",
      },
      {
        question: "How many miles is a 10K race?",
        answer: "10 kilometers equals approximately 6.2137 miles; try tapping the 10 sample chip!",
      },
      {
        question: "Are my chosen units saved?",
        answer: "Yes, your preferred units persist locally in your browser.",
      },
    ],
    relatedSlugs: ["length-converter", "speed-converter", "fuel-cost-calculator"],
  },
  {
    slug: "weight-converter",
    name: "Weight Converter",
    shortDescription: "Convert mg, g, kg, metric tons, ounces, pounds & stone",
    description:
      "Convert mass and weight accurately across metric (mg, g, kg, t) and imperial (oz, lb, stone) systems.",
    category: "converters",
    icon: "⚖️",
    color: "green",
    keywords: ["weight", "mass", "kg to lbs", "pounds to kg", "ounces", "grams", "stone"],
    popular: true,
    component: () => import("@/components/tools/WeightConverter"),
    howItWorks: [
      "Enter a weight or mass and choose your source and destination units.",
      "Every conversion normalizes cleanly through exact international kilogram definitions.",
    ],
    formula: {
      title: "International Avoirdupois Pound",
      expression: "1 lb = 0.45359237 kg (exact)   |   1 oz = 1/16 lb   |   1 stone = 14 lb",
    },
    faqs: [
      {
        question: "How many pounds are in 1 kilogram?",
        answer: "1 kilogram equals approximately 2.204623 avoirdupois pounds.",
      },
      {
        question: "How much is 1 stone in kg and lbs?",
        answer: "1 UK stone equals exactly 14 pounds, or 6.350293 kilograms.",
      },
      {
        question: "Is there a difference between metric ton and US ton?",
        answer: "Yes — Metric Ton (tonne) here equals exactly 1,000 kg (~2,204.62 lbs).",
      },
    ],
    relatedSlugs: ["cooking-measurement-converter", "bmi-calculator", "unit-price-comparison"],
  },
  {
    slug: "temperature-converter",
    name: "Temperature Converter",
    shortDescription: "Convert Celsius (°C), Fahrenheit (°F), Kelvin (K) & Rankine",
    description:
      "Convert temperatures instantly across Celsius, Fahrenheit, Kelvin, and Rankine scales with automatic absolute-zero detection.",
    category: "converters",
    icon: "🌡️",
    color: "green",
    keywords: ["temperature", "celsius", "fahrenheit", "kelvin", "rankine", "c to f"],
    component: () => import("@/components/tools/TemperatureConverter"),
    howItWorks: [
      "Enter any positive or negative temperature (including -40° where °C and °F meet).",
      "See all four thermodynamic scales simultaneously.",
    ],
    formula: {
      title: "Affine Scale Formulas",
      expression: "°F = (°C × 9/5) + 32   |   K = °C + 273.15   |   °R = K × 9/5",
    },
    faqs: [
      {
        question: "At what temperature are Celsius and Fahrenheit equal?",
        answer: "-40°C is exactly equal to -40°F.",
      },
      {
        question: "Why does a badge warn below 0 K?",
        answer: "0 Kelvin (-273.15 °C) is absolute zero, the lowest physically possible thermodynamic temperature.",
      },
      {
        question: "Can I enter negative temperatures?",
        answer: "Yes! Negative temperatures are fully supported.",
      },
    ],
    relatedSlugs: ["energy-converter", "pressure-converter", "cooking-measurement-converter"],
  },
  {
    slug: "area-converter",
    name: "Area Converter",
    shortDescription: "Convert sq ft, sq meters, acres, hectares & sq miles",
    description:
      "Convert land, room, and surface measurements across m², ft², cm², in², yd², hectares, acres, km², and mi².",
    category: "converters",
    icon: "🗺️",
    color: "green",
    keywords: ["area", "square feet", "square meters", "acres", "hectares", "land"],
    component: () => import("@/components/tools/AreaConverter"),
    howItWorks: [
      "Enter an area value and pick your source and target area units.",
      "Compare all 10 metric and imperial surface units in one view.",
    ],
    formula: {
      title: "Squared Linear Conversion",
      expression: "1 ft² = 0.09290304 m²   |   1 acre = 4,046.856 m²   |   1 ha = 10,000 m²",
    },
    faqs: [
      {
        question: "How many square feet are in 1 acre?",
        answer: "1 international acre equals exactly 43,560 square feet.",
      },
      {
        question: "How many acres are in a hectare?",
        answer: "1 hectare (10,000 m²) equals approximately 2.47105 acres.",
      },
      {
        question: "Can I click any unit card to set it as the target?",
        answer: "Yes — clicking any tile in the grid selects it as your target unit.",
      },
    ],
    relatedSlugs: ["length-converter", "volume-converter", "distance-converter"],
  },
  {
    slug: "volume-converter",
    name: "Volume Converter",
    shortDescription: "Convert liters, mL, gallons, cups, pints, quarts & m³",
    description:
      "Convert liquid and dry volumes accurately across metric liters/milliliters/cubic meters and US customary teaspoons, tablespoons, fluid ounces, cups, pints, quarts, and gallons.",
    category: "converters",
    icon: "🧪",
    color: "green",
    keywords: ["volume", "liters", "gallons", "milliliters", "cups", "pints", "quarts", "fl oz"],
    component: () => import("@/components/tools/VolumeConverter"),
    howItWorks: [
      "Type a volume measurement and pick From/To units.",
      "View all 10 metric and US customary volume units simultaneously.",
    ],
    formula: {
      title: "US Customary & Metric Volume",
      expression: "1 US Gallon = 3.785411784 L   |   1 US Cup = 236.588 mL",
    },
    faqs: [
      {
        question: "How many milliliters are in 1 US cup?",
        answer: "1 US customary cup equals 236.588 milliliters (8 US fluid ounces).",
      },
      {
        question: "Need ingredient weights (grams) for baking?",
        answer: "Check out our Cooking Measurement Converter, which adjusts grams per cup by ingredient density!",
      },
      {
        question: "How many liters are in a cubic meter (m³)?",
        answer: "1 cubic meter equals exactly 1,000 liters.",
      },
    ],
    relatedSlugs: ["cooking-measurement-converter", "area-converter", "pressure-converter"],
  },
  {
    slug: "speed-converter",
    name: "Speed Converter",
    shortDescription: "Convert km/h, mph, m/s, ft/s, knots & Mach",
    description:
      "Convert vehicle, wind, aviation, and physics speeds across km/h, mph, meters per second, feet per second, knots, and Mach.",
    category: "converters",
    icon: "🚀",
    color: "green",
    keywords: ["speed", "velocity", "kmh to mph", "knots", "mach", "meters per second"],
    component: () => import("@/components/tools/SpeedConverter"),
    howItWorks: [
      "Enter any speed value and select your source and target units.",
      "Compare speeds across road, maritime, and aerodynamic scales instantly.",
    ],
    formula: {
      title: "Exact Velocity Factors",
      expression: "1 m/s = 3.6 km/h   |   1 mph = 0.44704 m/s   |   1 knot = 1.852 km/h",
    },
    faqs: [
      {
        question: "What is 1 knot?",
        answer: "1 knot equals 1 nautical mile per hour, or exactly 1.852 km/h (~1.151 mph).",
      },
      {
        question: "How is Mach 1 defined here?",
        answer: "Mach 1 uses the International Standard Atmosphere (ISA) sea-level speed of sound at 15 °C: 340.29 m/s (1,225.04 km/h).",
      },
      {
        question: "How fast is 100 km/h in mph?",
        answer: "100 km/h equals approximately 62.137 mph.",
      },
    ],
    relatedSlugs: ["distance-converter", "time-converter", "fuel-cost-calculator"],
  },
  {
    slug: "time-converter",
    name: "Time Converter",
    shortDescription: "Convert milliseconds, seconds, minutes, hours, days, weeks & years",
    description:
      "Convert durations effortlessly across milliseconds, seconds, minutes, hours, days, weeks, average months, and Gregorian years.",
    category: "converters",
    icon: "⌚",
    color: "green",
    keywords: ["time converter", "hours to minutes", "seconds to days", "milliseconds", "duration"],
    component: () => import("@/components/tools/TimeConverter"),
    howItWorks: [
      "Type any duration value and pick From and To time units.",
      "Inspect the exact breakdown across all 8 time scales below.",
    ],
    formula: {
      title: "Seconds Base Table",
      expression: "1 min = 60 s | 1 hr = 3,600 s | 1 day = 86,400 s | 1 Gregorian yr = 365.2425 days",
    },
    faqs: [
      {
        question: "How many seconds are in a day?",
        answer: "A standard 24-hour day contains exactly 86,400 seconds.",
      },
      {
        question: "Why does Gregorian Year use 365.2425 days?",
        answer: "Accounting for leap years every 4 years minus century exceptions yields an average Gregorian year of 365.2425 days.",
      },
      {
        question: "Need exact calendar dates instead of average months?",
        answer: "Use our Date Difference Calculator for exact calendar year/month/day spans between two specific dates.",
      },
    ],
    relatedSlugs: ["date-difference-calculator", "stopwatch", "countdown-timer"],
  },
  {
    slug: "data-size-converter",
    name: "Data Size Converter",
    shortDescription: "Convert bits, Bytes, KB, MB, GB, TB & PB (1024 or 1000)",
    description:
      "Convert file sizes and storage capacities between bits, bytes, KB/KiB, MB/MiB, GB/GiB, TB/TiB, and PB/PiB with switchable Binary (1024) and SI Decimal (1000) modes.",
    category: "converters",
    icon: "💾",
    color: "green",
    keywords: ["data size", "mb to gb", "kb to mb", "bytes", "bits", "kib", "mib", "gib", "storage"],
    component: () => import("@/components/tools/DataSizeConverter"),
    howItWorks: [
      "Toggle between Binary IEC (1024-based, used by OS memory/Windows) and SI Decimal (1000-based, used by SSD/HDD manufacturers).",
      "Enter any storage value to see all units from bits to petabytes simultaneously.",
    ],
    formula: {
      title: "Binary (IEC) vs Decimal (SI)",
      expression: "Binary: 1 GiB = 1,024 MiB = 2³⁰ B   |   Decimal: 1 GB = 1,000 MB = 10⁹ B",
    },
    faqs: [
      {
        question: "Why does a 1 TB drive show ~931 GB in my operating system?",
        answer: "Drive makers advertise 1 TB = 10¹² bytes (SI decimal), whereas Windows/OS report 10¹² ÷ 1024³ ≈ 931.32 GiB.",
      },
      {
        question: "How many bits are in a byte?",
        answer: "1 byte equals exactly 8 bits.",
      },
      {
        question: "Can I click a unit tile in the grid to make it my output?",
        answer: "Yes! Tap any card in the grid to switch your target unit.",
      },
    ],
    relatedSlugs: ["number-base-converter", "time-converter", "speed-converter"],
  },
  {
    slug: "currency-converter",
    name: "Currency Converter",
    shortDescription: "Live global exchange rates with local caching & offline fallback",
    description:
      "Convert between 150+ world currencies using free live exchange rates cached locally for speed, with graceful bundled offline fallback rates.",
    category: "converters",
    icon: "💱",
    color: "green",
    keywords: ["currency", "exchange rate", "usd to eur", "usd to inr", "forex", "money converter"],
    popular: true,
    component: () => import("@/components/tools/CurrencyConverter"),
    howItWorks: [
      "ClayTools fetches current exchange rates in your browser and caches them locally for 6 hours.",
      "If your connection is offline or blocked, bundled fallback rates keep conversions working smoothly.",
      "Tap Refresh anytime to pull the latest rates.",
    ],
    formula: {
      title: "Cross-Rate Conversion",
      expression: "Output = Amount × (Target USD Rate ÷ Source USD Rate)",
    },
    faqs: [
      {
        question: "Where do the live currency rates come from?",
        answer: "Rates are fetched client-side from free keyless public currency feeds (jsDelivr currency-api with open.er-api fallback) and cached in localStorage.",
      },
      {
        question: "What happens if I am offline?",
        answer: "A badge clearly indicates 'Offline Fallback Rates' and uses the bundled rate snapshot so the tool never breaks.",
      },
      {
        question: "Are bank or card conversion fees included?",
        answer: "No — displayed rates reflect mid-market reference rates without bank spread or foreign transaction fees.",
      },
    ],
    relatedSlugs: ["gst-calculator", "percentage-calculator", "salary-calculator"],
  },
  {
    slug: "number-base-converter",
    name: "Number Base Converter",
    shortDescription: "Convert Binary, Octal, Decimal & Hexadecimal with BigInt",
    description:
      "Translate integers instantly between Binary (base 2), Octal (base 8), Decimal (base 10), and Hexadecimal (base 16) with arbitrary-precision BigInt support.",
    category: "converters",
    icon: "0️⃣",
    color: "green",
    keywords: ["binary", "hexadecimal", "octal", "decimal", "number base", "radix", "programmer"],
    component: () => import("@/components/tools/NumberBaseConverter"),
    howItWorks: [
      "Choose your input radix (Decimal, Binary, Hex, or Octal).",
      "Type any size integer (including 64-bit+ numbers) — invalid digits for that base trigger friendly inline feedback.",
    ],
    formula: {
      title: "Positional Radix Representation",
      expression: "N = Σ dᵢ × baseⁱ",
    },
    faqs: [
      {
        question: "Does this work for numbers larger than 2⁵³?",
        answer: "Yes! Using JavaScript BigInt avoids 53-bit integer overflow for 64-bit, 128-bit, and larger integers.",
      },
      {
        question: "Can I paste prefixes like 0xFF or 0b1010?",
        answer: "Yes — prefixes (0b, 0o, 0x) and spaces/underscores are stripped automatically.",
      },
      {
        question: "How is grouped binary formatted?",
        answer: "Binary digits are padded to 4-bit nibbles so hex correspondence is easy to read at a glance.",
      },
    ],
    relatedSlugs: ["data-size-converter", "color-converter", "roman-numeral-converter"],
  },
  {
    slug: "roman-numeral-converter",
    name: "Roman Numeral Converter",
    shortDescription: "Bidirectional Integer ↔ Roman Numeral (1 to 3,999)",
    description:
      "Convert whole numbers to standard Roman numerals or decode Roman numerals back into integers with strict canonical validation and symbol breakdown.",
    category: "converters",
    icon: "🏛️",
    color: "green",
    keywords: ["roman numeral", "roman numbers", "mmxxvi", "iv", "xl", "convert roman"],
    component: () => import("@/components/tools/RomanNumeralConverter"),
    howItWorks: [
      "Toggle between Number → Roman and Roman → Number.",
      "Numbers between 1 and 3,999 show the additive/subtractive symbol breakdown automatically.",
    ],
    formula: {
      title: "Standard Subtractive Roman Notation",
      expression: "I=1, IV=4, V=5, IX=9, X=10, XL=40, L=50, XC=90, C=100, CD=400, D=500, CM=900, M=1000",
    },
    faqs: [
      {
        question: "Why is the maximum value 3,999?",
        answer: "Standard Roman numerals do not repeat M four times (MMMM), so standard notation covers 1 through 3,999 (MMMCMXCIX).",
      },
      {
        question: "Why did 'IIII' or 'IC' show a validation error?",
        answer: "Standard subtractive notation requires IV instead of IIII and XCIX instead of IC; ClayTools checks canonical round-trip encoding.",
      },
      {
        question: "Is there a Roman numeral for zero?",
        answer: "No — classical Roman numerals started at 1 (I).",
      },
    ],
    relatedSlugs: ["number-to-words-converter", "number-base-converter", "age-calculator"],
  },
  {
    slug: "number-to-words-converter",
    name: "Number to Words Converter",
    shortDescription: "Spell out numbers & check-writing currency amounts in English",
    description:
      "Convert integers and decimals up to quadrillions into properly hyphenated English words and check-writing dollar-and-cent phrasing.",
    category: "converters",
    icon: "🔤",
    color: "green",
    keywords: ["number to words", "spell number", "check writer", "numbers in english"],
    component: () => import("@/components/tools/NumberToWordsConverter"),
    howItWorks: [
      "Enter any integer or decimal number (negative numbers and commas are supported).",
      "Copy the spelled-out title-case phrase or check-writing currency format.",
    ],
    formula: {
      title: "Short Scale Grouping",
      expression: "Groups of 3 digits → thousand, million, billion, trillion, quadrillion",
    },
    faqs: [
      {
        question: "How are decimal digits read?",
        answer: "Digits after the decimal point are read individually (e.g., 3.14 → 'three point one four'), while check-writing mode formats cents cleanly.",
      },
      {
        question: "How large a number can I convert?",
        answer: "Up to 18 integer digits (999 quadrillion).",
      },
      {
        question: "Does it follow standard English hyphenation?",
        answer: "Yes — compound numbers from 21 to 99 (like forty-two) are properly hyphenated.",
      },
    ],
    relatedSlugs: ["roman-numeral-converter", "currency-converter", "case-converter"],
  },
  {
    slug: "cooking-measurement-converter",
    name: "Cooking Measurement Converter",
    shortDescription: "Convert cups, tbsp, tsp, mL & ingredient-specific grams",
    description:
      "Convert recipe measurements accurately between US cups, tablespoons, teaspoons, fluid ounces, mL, liters, ounces, and ingredient-specific grams.",
    category: "converters",
    icon: "🥣",
    color: "green",
    keywords: ["cooking", "baking", "cups to grams", "tbsp to ml", "tsp", "recipe converter"],
    component: () => import("@/components/tools/CookingConverter"),
    howItWorks: [
      "Pick your ingredient (e.g., All-Purpose Flour, Sugar, Butter, Honey) so volume-to-weight density is accurate.",
      "Enter a quantity and convert across all 8 kitchen units at once.",
    ],
    formula: {
      title: "Density-Aware Volume to Weight",
      expression: "Grams = (Volume in mL ÷ 236.588 mL/cup) × Ingredient Grams per Cup",
    },
    faqs: [
      {
        question: "Why does 1 cup of flour weigh 120g while 1 cup of sugar weighs 200g?",
        answer: "Cups measure volume while grams measure mass. Different ingredients pack at different densities, so choosing the ingredient ensures accurate baking weights.",
      },
      {
        question: "Are tablespoons and teaspoons US standard?",
        answer: "Yes — 1 US tablespoon = 14.79 mL (3 teaspoons), and 16 tablespoons = 1 US cup.",
      },
      {
        question: "How should I measure flour for 120g/cup?",
        answer: "120g per cup corresponds to the spoon-and-level baking standard.",
      },
    ],
    relatedSlugs: ["volume-converter", "weight-converter", "ratio-calculator"],
  },
  {
    slug: "time-zone-converter",
    name: "Time Zone Converter",
    shortDescription: "Convert meeting times across global cities with DST accuracy",
    description:
      "Schedule global calls effortlessly using native IANA time zones with automatic Daylight Saving Time (DST) handling and day-shift indicators.",
    category: "converters",
    icon: "🌐",
    color: "green",
    keywords: ["time zone", "utc", "est to ist", "pst to gmt", "meeting planner", "dst"],
    component: () => import("@/components/tools/TimeZoneConverter"),
    howItWorks: [
      "Pick the date, source time, and source city/time zone.",
      "Choose your destination city to see both 12-hour and 24-hour times plus day-shift (+1d / -1d).",
    ],
    formula: {
      title: "IANA Daylight-Saving Aware Resolution",
      expression: "Target Local = Instant UTC(Source Wall Time, Source IANA Zone) → Target Zone",
    },
    faqs: [
      {
        question: "Does it account for Daylight Saving Time automatically?",
        answer: "Yes! By passing the specific calendar date into your browser's IANA Intl database, summer/winter DST offsets adjust automatically.",
      },
      {
        question: "Does this need an internet connection?",
        answer: "No — your browser includes the full IANA time zone rules locally.",
      },
      {
        question: "Can I see multiple cities live at once?",
        answer: "Check out our World Clock tool to pin multiple live city clocks side-by-side.",
      },
    ],
    relatedSlugs: ["world-clock", "time-converter", "date-difference-calculator"],
  },
  {
    slug: "pressure-converter",
    name: "Pressure Converter",
    shortDescription: "Convert Pa, kPa, MPa, bar, mbar, psi, atm & mmHg",
    description:
      "Convert tire, weather, hydraulic, and scientific pressures across Pascals, kilopascals, megapascals, bar, millibar, PSI, atmospheres, and mmHg/Torr.",
    category: "converters",
    icon: "🛞",
    color: "green",
    keywords: ["pressure", "psi to bar", "kpa", "atm", "pascal", "mmhg", "torr"],
    component: () => import("@/components/tools/PressureConverter"),
    howItWorks: [
      "Enter a pressure value and choose source/target units.",
      "Inspect all 8 metric, imperial, and barometric units together.",
    ],
    formula: {
      title: "SI Pascal Reference",
      expression: "1 atm = 101,325 Pa = 1.01325 bar ≈ 14.6959 psi = 760 mmHg",
    },
    faqs: [
      {
        question: "How many PSI are in 1 bar?",
        answer: "1 bar (100 kPa) equals approximately 14.5038 pounds per square inch (PSI).",
      },
      {
        question: "Is mmHg equivalent to Torr?",
        answer: "Within standard everyday precision, 1 mmHg and 1 Torr are both 1/760 of a standard atmosphere (~133.322 Pa).",
      },
      {
        question: "Are negative pressures allowed?",
        answer: "Absolute pressure scales start at 0 (perfect vacuum), so non-negative values are expected.",
      },
    ],
    relatedSlugs: ["energy-converter", "temperature-converter", "speed-converter"],
  },
  {
    slug: "energy-converter",
    name: "Energy Converter",
    shortDescription: "Convert Joules, kJ, MJ, calories, kcal, Wh, kWh, BTU & ft·lb",
    description:
      "Convert electrical, nutritional, and thermal energy across Joules, kilojoules, calories, food kilocalories (kcal), watt-hours, kilowatt-hours, BTU, and foot-pounds.",
    category: "converters",
    icon: "⚡",
    color: "green",
    keywords: ["energy", "joules", "calories", "kcal", "kwh", "btu", "kilojoules"],
    component: () => import("@/components/tools/EnergyConverter"),
    howItWorks: [
      "Enter an energy value and select any From and To units.",
      "Useful for nutrition labels (kcal ↔ kJ), electricity bills (kWh ↔ MJ), and HVAC sizing (BTU).",
    ],
    formula: {
      title: "SI Joule Reference",
      expression: "1 cal = 4.184 J   |   1 kcal = 4,184 J   |   1 kWh = 3,600,000 J",
    },
    faqs: [
      {
        question: "What is the difference between 'cal' and 'kcal' on food labels?",
        answer: "Nutrition 'Calories' (with a capital C) actually equal 1 kilocalorie (kcal = 4,184 Joules), whereas 1 small calorie (cal) is 4.184 Joules.",
      },
      {
        question: "How many Joules are in 1 kWh?",
        answer: "1 kilowatt-hour equals 3.6 megajoules (3,600,000 Joules).",
      },
      {
        question: "What is BTU?",
        answer: "British Thermal Unit (~1,055.06 Joules), commonly used for heating and air conditioning capacity.",
      },
    ],
    relatedSlugs: ["calorie-calculator", "pressure-converter", "temperature-converter"],
  },
];
