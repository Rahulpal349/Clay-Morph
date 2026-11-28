import type { ToolDefinition } from "@/config/tools.config";

export const CALCULATOR_TOOLS: ToolDefinition[] = [
  {
    slug: "basic-calculator",
    name: "Basic Calculator",
    shortDescription: "Fast everyday arithmetic with keypad & session tape",
    description:
      "Perform instant addition, subtraction, multiplication, division, and parenthesized math right in your browser with keyboard input and calculation history.",
    category: "math",
    icon: "🧮",
    color: "lavender",
    keywords: ["calculator", "basic math", "add", "subtract", "multiply", "divide", "arithmetic"],
    popular: true,
    component: () => import("@/components/tools/BasicCalculator"),
    howItWorks: [
      "Tap the tactile keypad buttons or type any expression directly into the display.",
      "Standard order of operations (PEMDAS/BODMAS) is respected automatically.",
      "Press = or Enter to save the equation to your session history tape.",
    ],
    formula: {
      title: "Order of Operations",
      expression: "Parentheses ( ) → Multiplication × & Division ÷ → Addition + & Subtraction −",
    },
    faqs: [
      {
        question: "Does the calculator follow order of operations (PEMDAS)?",
        answer: "Yes. Expressions inside parentheses are evaluated first, followed by multiplication/division, and finally addition/subtraction.",
      },
      {
        question: "Can I type using my physical keyboard?",
        answer: "Yes! Click the expression line to type numbers and operators directly, and press Enter to record a result to history.",
      },
      {
        question: "How are floating-point rounding errors handled?",
        answer: "Results are normalized to eliminate binary float artifacts such as 0.1 + 0.2 = 0.30000000000000004.",
      },
    ],
    relatedSlugs: ["scientific-calculator", "percentage-calculator", "fraction-calculator"],
  },
  {
    slug: "scientific-calculator",
    name: "Scientific Calculator",
    shortDescription: "Trig, logarithms, powers, roots, factorials & constants",
    description:
      "Evaluate trigonometry (sin, cos, tan), base-10 and natural logarithms, exponents, factorials, and π/e constants in Degrees or Radians.",
    category: "math",
    icon: "📐",
    color: "lavender",
    keywords: ["scientific", "trig", "sin", "cos", "tan", "log", "ln", "factorial", "radians", "degrees"],
    component: () => import("@/components/tools/ScientificCalculator"),
    howItWorks: [
      "Toggle between DEG (degrees) and RAD (radians) at the top left.",
      "Tap function buttons or type functions like sin(30), log(100), or 5! directly.",
      "Tap ANS anytime to insert your last calculated result into a new expression.",
    ],
    formula: {
      title: "Supported Functions & Constants",
      expression: "sin, cos, tan, asin, acos, atan, sqrt, cbrt, log, ln, abs, n!, pi, e",
    },
    faqs: [
      {
        question: "What is the difference between log and ln?",
        answer: "log(x) computes the common base-10 logarithm, whereas ln(x) computes the natural logarithm using Euler's number e.",
      },
      {
        question: "How do I switch between Degrees and Radians?",
        answer: "Use the DEG / RAD pill toggle at the top of the calculator; trig functions immediately recalculate in your chosen angle mode.",
      },
      {
        question: "Does this calculator execute expressions safely?",
        answer: "Yes. It uses a dedicated recursive-descent mathematical parser without eval().",
      },
    ],
    relatedSlugs: ["basic-calculator", "square-root-calculator", "percentage-calculator"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    shortDescription: "Find X% of Y, what % X is of Y, or adjust by ±%",
    description:
      "Solve the three most common percentage questions instantly: percentage of a number, part-to-whole ratio as a percent, and percentage increase or decrease.",
    category: "math",
    icon: "💯",
    color: "lavender",
    keywords: ["percentage", "percent", "percent of", "markup", "math"],
    popular: true,
    component: () => import("@/components/tools/PercentageCalculator"),
    howItWorks: [
      "Pick one of the three percentage modes at the top.",
      "Enter your two values — the result updates live as you type.",
      "Copy the formatted explanation with one tap.",
    ],
    formula: {
      title: "Percentage Equations",
      expression: "X% of Y = (X ÷ 100) × Y   |   X as % of Y = (X ÷ Y) × 100",
    },
    faqs: [
      {
        question: "How do I calculate 20% of a price?",
        answer: "Select 'X% of Y', enter 20 in Percentage, and enter your price in Of Value.",
      },
      {
        question: "Can I use negative changes in Adjust by ±%?",
        answer: "Yes! Enter a negative number such as -15 to decrease the base value by 15%.",
      },
      {
        question: "How accurate are repeating decimal percentages?",
        answer: "Calculations preserve up to 12 significant digits and suppress binary floating-point drift.",
      },
    ],
    relatedSlugs: ["percentage-change-calculator", "discount-calculator", "tip-calculator"],
  },
  {
    slug: "percentage-change-calculator",
    name: "Percentage Change Calculator",
    shortDescription: "Measure % increase or decrease between two values",
    description:
      "Compare an initial value and a new value to compute the exact percentage increase or decrease along with the absolute numeric difference.",
    category: "math",
    icon: "📈",
    color: "lavender",
    keywords: ["percentage change", "percent increase", "percent decrease", "growth rate"],
    component: () => import("@/components/tools/PercentageChangeCalculator"),
    howItWorks: [
      "Enter the starting (initial) value and the ending (final) value.",
      "ClayTools detects whether the value increased or decreased and computes the percentage delta.",
    ],
    formula: {
      title: "Relative Percentage Change",
      expression: "% Change = ((Final − Initial) ÷ |Initial|) × 100",
    },
    faqs: [
      {
        question: "Why can't the initial value be zero?",
        answer: "Percentage change divides by the initial value, and division by zero is mathematically undefined.",
      },
      {
        question: "How does negative initial value work?",
        answer: "Dividing by |Initial| keeps the sign of the change intuitive (moving from -10 to -5 is a +50% improvement).",
      },
      {
        question: "Is percentage change the same as percentage difference?",
        answer: "Percentage change measures directional change from a baseline, while percentage difference divides by the average of two symmetric values.",
      },
    ],
    relatedSlugs: ["percentage-calculator", "discount-calculator", "compound-interest-calculator"],
  },
  {
    slug: "average-calculator",
    name: "Average Calculator",
    shortDescription: "Mean, median, mode, min, max, range & standard deviation",
    description:
      "Paste any list of numbers to compute arithmetic mean, median, mode, sum, range, and both population and sample standard deviations.",
    category: "math",
    icon: "📊",
    color: "lavender",
    keywords: ["average", "mean", "median", "mode", "statistics", "standard deviation", "sum"],
    component: () => import("@/components/tools/AverageCalculator"),
    howItWorks: [
      "Enter or paste numbers separated by commas, spaces, semicolons, or new lines.",
      "View mean, median, and mode immediately alongside count, sum, range, and standard deviation.",
    ],
    formula: {
      title: "Arithmetic Mean",
      expression: "Mean = (x₁ + x₂ + … + xₙ) ÷ n",
    },
    faqs: [
      {
        question: "What is the difference between mean and median?",
        answer: "Mean is the sum divided by count; median is the middle value when sorted, which resists extreme outliers.",
      },
      {
        question: "What if every number appears only once?",
        answer: "When no number repeats more than once, the dataset has no mode (shown as None).",
      },
      {
        question: "Why are two standard deviations shown?",
        answer: "Population standard deviation divides by N (entire dataset), while sample standard deviation divides by N−1 (Bessel's correction).",
      },
    ],
    relatedSlugs: ["percentage-calculator", "ratio-calculator", "basic-calculator"],
  },
  {
    slug: "ratio-calculator",
    name: "Ratio Calculator",
    shortDescription: "Solve proportions A:B = C:D and simplify ratios",
    description:
      "Solve for any missing term in a proportion (A:B = C:D) and automatically reduce integer ratios to lowest terms—ideal for aspect ratios and recipe scaling.",
    category: "math",
    icon: "⚖️",
    color: "lavender",
    keywords: ["ratio", "proportion", "aspect ratio", "16:9", "scale", "simplify"],
    component: () => import("@/components/tools/RatioCalculator"),
    howItWorks: [
      "Enter any 3 of the 4 fields (A, B, C, D) and leave the unknown field blank.",
      "ClayTools cross-multiplies automatically to solve the missing value and simplifies A:B.",
    ],
    formula: {
      title: "Cross-Multiplication",
      expression: "A ÷ B = C ÷ D   ⇒   A × D = B × C",
    },
    faqs: [
      {
        question: "How do I scale a 16:9 screen resolution?",
        answer: "Enter A=16, B=9, C=1920, leave D blank — it immediately solves D = 1080.",
      },
      {
        question: "What happens if I leave two fields blank?",
        answer: "A proportion needs 3 known values to uniquely solve the 4th, so an inline message prompts you to leave only 1 blank.",
      },
      {
        question: "How is the simplified ratio calculated?",
        answer: "For whole-number A and B, both terms are divided by their Greatest Common Divisor (GCD).",
      },
    ],
    relatedSlugs: ["fraction-calculator", "cooking-measurement-converter", "percentage-calculator"],
  },
  {
    slug: "fraction-calculator",
    name: "Fraction Calculator",
    shortDescription: "Add, subtract, multiply & divide fractions in lowest terms",
    description:
      "Perform fraction arithmetic (+, −, ×, ÷) with instant Greatest Common Divisor simplification, mixed-number conversion, and decimal equivalents.",
    category: "math",
    icon: "🍕",
    color: "lavender",
    keywords: ["fraction", "numerator", "denominator", "mixed number", "simplify fraction"],
    component: () => import("@/components/tools/FractionCalculator"),
    howItWorks: [
      "Enter whole-number numerators and non-zero denominators for both fractions.",
      "Pick +, −, ×, or ÷ to compute the simplified fraction, mixed form, and decimal.",
    ],
    formula: {
      title: "Fraction Operations",
      expression: "(a/b) + (c/d) = (ad + bc) / bd   |   (a/b) ÷ (c/d) = (ad) / (bc)",
    },
    faqs: [
      {
        question: "How are fractions simplified automatically?",
        answer: "The Euclidean GCD algorithm divides both numerator and denominator by their largest shared factor.",
      },
      {
        question: "When does a mixed number appear?",
        answer: "Whenever the simplified improper fraction has an absolute numerator larger than its denominator.",
      },
      {
        question: "Can I enter negative numerators?",
        answer: "Yes! Negative integers work cleanly across addition, subtraction, multiplication, and division.",
      },
    ],
    relatedSlugs: ["ratio-calculator", "basic-calculator", "percentage-calculator"],
  },
  {
    slug: "square-root-calculator",
    name: "Square Root Calculator",
    shortDescription: "Square, cube & nth roots with simplified radical form",
    description:
      "Find exact or high-precision square roots (√x), cube roots (∛x), and 4th roots, plus exact integer checks and simplified radical expressions.",
    category: "math",
    icon: "√",
    color: "lavender",
    keywords: ["square root", "sqrt", "cube root", "radical", "nth root", "math"],
    component: () => import("@/components/tools/SquareRootCalculator"),
    howItWorks: [
      "Enter any number and choose √ Square (2), ∛ Cube (3), or ⁴√ 4th Root.",
      "See the decimal root, squared value, perfect-power badge, and simplified radical (e.g., √12 = 2√3).",
    ],
    formula: {
      title: "Principal n-th Root",
      expression: "ⁿ√x = x^(1/n)",
    },
    faqs: [
      {
        question: "Why can't I take the square root of a negative number here?",
        answer: "Real-number square and even roots require x ≥ 0; negative inputs return an imaginary number outside real arithmetic. Switch to Cube Root (3) for negative odd roots like ∛(-27) = -3.",
      },
      {
        question: "What is simplified radical form?",
        answer: "For whole numbers like 72, factoring out perfect squares writes √72 cleanly as 6√2.",
      },
      {
        question: "How accurate are irrational roots?",
        answer: "Calculations preserve up to 12 significant figures using double-precision math.",
      },
    ],
    relatedSlugs: ["scientific-calculator", "basic-calculator", "average-calculator"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    shortDescription: "Exact years, months, days & next birthday countdown",
    description:
      "Calculate your exact chronological age in years, months, and days, along with total weeks, days, hours, minutes, and a live countdown to your next birthday.",
    category: "date-time",
    icon: "🎂",
    color: "yellow",
    keywords: ["age", "birthday", "dob", "date of birth", "years months days", "countdown", "leap year"],
    popular: true,
    component: () => import("@/components/tools/AgeCalculator"),
    howItWorks: [
      "Select your date of birth and an optional target ('as of') date — which defaults to today.",
      "ClayTools computes exact calendar years, months, and remaining days using UTC calendar rules so Daylight Saving Time never shifts a day.",
      "End-of-month and leap-year dates (including February 29 birthdays) are handled accurately across 28-, 29-, 30-, and 31-day months.",
    ],
    formula: {
      title: "Calendar Borrow Method",
      expression: "Years = Y₂ − Y₁  |  Months = M₂ − M₁  |  Days = D₂ − D₁ (borrow days from preceding month when D₂ < D₁)",
    },
    faqs: [
      {
        question: "How does the Age Calculator handle leap years and February 29 birthdays?",
        answer: "Leap years are included in total day counts automatically. For February 29 births, non-leap-year birthday countdowns observe the anniversary on March 1 while preserving exact day totals.",
      },
      {
        question: "Can I check what my age was or will be on a specific date?",
        answer: "Yes! Change the 'Calculate Age As Of' field to any past or future date after your birth date.",
      },
      {
        question: "Is my birth date stored or sent to a server?",
        answer: "Never. All date math runs locally inside your browser.",
      },
    ],
    relatedSlugs: ["date-difference-calculator", "days-until-calculator", "bmi-calculator"],
  },
  {
    slug: "date-difference-calculator",
    name: "Date Difference Calculator",
    shortDescription: "Exact calendar duration, weekdays & weekends between dates",
    description:
      "Find the exact years, months, days, total days, weekdays, and weekend days between any two calendar dates.",
    category: "date-time",
    icon: "📅",
    color: "yellow",
    keywords: ["date difference", "days between", "calendar duration", "weekdays", "working days"],
    component: () => import("@/components/tools/DateDifferenceCalculator"),
    howItWorks: [
      "Choose a Start Date and an End Date (order doesn't matter).",
      "Optionally toggle 'Include end date' (+1 day) for inclusive project schedules.",
      "View exact calendar years/months/days along with weekdays and weekend day totals.",
    ],
    formula: {
      title: "Calendar & Business Day Breakdown",
      expression: "Total Days = (End UTC − Start UTC) ÷ 86,400,000 ms",
    },
    faqs: [
      {
        question: "Does it matter if the start date is after the end date?",
        answer: "No. ClayTools automatically measures the positive span between the two dates.",
      },
      {
        question: "How are weekdays calculated?",
        answer: "Weekdays count Monday through Friday across the interval, excluding Saturdays and Sundays.",
      },
      {
        question: "Are leap years accounted for?",
        answer: "Yes — February 29 in leap years is counted accurately in both calendar and total day counts.",
      },
    ],
    relatedSlugs: ["days-until-calculator", "age-calculator", "time-converter"],
  },
  {
    slug: "days-until-calculator",
    name: "Days Until Calculator",
    shortDescription: "Live countdown to birthdays, launches, holidays & trips",
    description:
      "Count down the exact days, weeks, hours, minutes, and seconds remaining until any upcoming event or calendar date.",
    category: "date-time",
    icon: "⏳",
    color: "yellow",
    keywords: ["days until", "countdown", "event countdown", "days left", "days till"],
    component: () => import("@/components/tools/DaysUntilCalculator"),
    howItWorks: [
      "Enter an optional event label and pick your target date.",
      "Watch the live countdown update every second alongside weeks and weekday info.",
    ],
    formula: {
      title: "Countdown Calculation",
      expression: "Remaining Days = Target Midnight − Local Today",
    },
    faqs: [
      {
        question: "What happens if I select a date in the past?",
        answer: "The calculator cleanly tells you how many days ago that date occurred.",
      },
      {
        question: "Does the live clock adjust to my local time zone?",
        answer: "Yes — the HH:MM:SS timer counts down to midnight in your browser's local time zone.",
      },
      {
        question: "Can I share the countdown?",
        answer: "Yes, use Copy Result or Share at the bottom of the result card.",
      },
    ],
    relatedSlugs: ["date-difference-calculator", "countdown-timer", "age-calculator"],
  },
  {
    slug: "bmi-calculator",
    name: "BMI Calculator",
    shortDescription: "Body Mass Index, category scale & healthy weight range",
    description:
      "Calculate your Body Mass Index (BMI) in Metric (cm/kg) or Imperial (ft/in & lbs), view where you fall on the WHO scale, and discover your healthy weight range.",
    category: "health",
    icon: "💗",
    color: "pink",
    keywords: ["bmi", "body mass index", "weight", "height", "healthy weight", "metric", "imperial"],
    popular: true,
    component: () => import("@/components/tools/BmiCalculator"),
    howItWorks: [
      "Switch effortlessly between Metric (cm and kg) and Imperial (feet, inches, and lbs).",
      "View your live BMI score, BMI Prime ratio, and World Health Organization (WHO) adult category.",
      "Inspect the visual pastel gauge and personalized healthy weight range for your height.",
    ],
    formula: {
      title: "Standard Adult BMI Formula",
      expression: "BMI = weight (kg) ÷ height (m)²   |   Imperial: weight (lb) × 703.07 ÷ height (in)²",
    },
    faqs: [
      {
        question: "What is a healthy adult BMI range?",
        answer: "According to the WHO, an adult BMI between 18.5 and 24.9 falls in the normal weight band.",
      },
      {
        question: "What is BMI Prime?",
        answer: "BMI Prime is the ratio of your BMI to 25.0 (the upper normal limit). Values between 0.74 and 0.99 fall in the normal band.",
      },
      {
        question: "Does ClayTools save my health inputs?",
        answer: "No personal height or weight figures ever leave your device.",
      },
    ],
    relatedSlugs: ["calorie-calculator", "age-calculator", "weight-converter"],
  },
  {
    slug: "calorie-calculator",
    name: "Calorie Calculator",
    shortDescription: "Daily BMR, TDEE maintenance & weight goal targets",
    description:
      "Estimate your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE) with Mifflin-St Jeor, plus suggested protein, carb, and fat macros.",
    category: "health",
    icon: "🥗",
    color: "pink",
    keywords: ["calorie", "tdee", "bmr", "macros", "weight loss", "maintenance calories"],
    component: () => import("@/components/tools/CalorieCalculator"),
    howItWorks: [
      "Select biological sex, age, height, weight, and typical weekly activity level.",
      "ClayTools computes resting BMR and multiplies by your activity factor for maintenance calories.",
      "View mild weight loss, standard weight loss, lean gain targets, and balanced macro grams.",
    ],
    formula: {
      title: "Mifflin-St Jeor Equation",
      expression: "BMR = 10×weight(kg) + 6.25×height(cm) − 5×age + s   (s = +5 male, −161 female)",
    },
    faqs: [
      {
        question: "What is the difference between BMR and TDEE?",
        answer: "BMR is the energy burned at complete rest; TDEE multiplies BMR by your activity level to estimate total daily calories burned.",
      },
      {
        question: "How are the weight loss calorie targets determined?",
        answer: "Mild loss subtracts 250 kcal/day (~0.25 kg/week) and standard loss subtracts 500 kcal/day (~0.5 kg/week), floored safely at 1,200 kcal.",
      },
      {
        question: "How are the daily macro grams split?",
        answer: "Maintenance macros use a balanced 30% protein (4 kcal/g), 40% carbohydrate (4 kcal/g), and 30% fat (9 kcal/g) ratio.",
      },
    ],
    relatedSlugs: ["bmi-calculator", "energy-converter", "weight-converter"],
  },
  {
    slug: "gst-calculator",
    name: "GST Calculator",
    shortDescription: "Add or extract GST / VAT with CGST & SGST breakdown",
    description:
      "Quickly calculate Goods and Services Tax (GST) or VAT from a net price, or reverse-calculate tax-inclusive totals with automatic 50/50 CGST & SGST split.",
    category: "finance",
    icon: "🧾",
    color: "orange",
    keywords: ["gst", "vat", "tax", "cgst", "sgst", "inclusive", "exclusive"],
    component: () => import("@/components/tools/GstCalculator"),
    howItWorks: [
      "Choose 'Add GST' for pre-tax amounts or 'Remove GST' when starting from a tax-inclusive price.",
      "Pick a common slab (5%, 12%, 18%, 28%) or type any custom rate.",
    ],
    formula: {
      title: "Inclusive vs Exclusive GST",
      expression: "Add: Gross = Net × (1 + r/100)   |   Remove: Net = Gross ÷ (1 + r/100)",
    },
    faqs: [
      {
        question: "How do I extract GST from a tax-inclusive MRP?",
        answer: "Switch to 'Remove GST', enter the final price and rate, and ClayTools divides by (1 + rate/100) rather than simply subtracting a flat percentage.",
      },
      {
        question: "Can I use this for European VAT or sales tax?",
        answer: "Yes! Any value-added tax percentage works identically — just enter your local VAT rate.",
      },
      {
        question: "What are CGST and SGST?",
        answer: "In dual-GST systems (such as India), intrastate GST splits evenly into 50% Central GST (CGST) and 50% State GST (SGST).",
      },
    ],
    relatedSlugs: ["discount-calculator", "percentage-calculator", "tip-calculator"],
  },
  {
    slug: "emi-calculator",
    name: "EMI Calculator",
    shortDescription: "Monthly loan EMI, total interest & yearly amortization",
    description:
      "Calculate your monthly loan installment (EMI) for home, auto, or personal loans, visualize principal vs. interest share, and inspect year-by-year payoff.",
    category: "finance",
    icon: "🏦",
    color: "orange",
    keywords: ["emi", "loan", "mortgage", "car loan", "interest", "amortization"],
    popular: true,
    component: () => import("@/components/tools/EmiCalculator"),
    howItWorks: [
      "Enter your loan principal, annual interest rate (%), and tenure in years or months.",
      "View your fixed monthly EMI, principal-to-interest ratio bar, and annual amortization table.",
    ],
    formula: {
      title: "Reducing-Balance EMI Formula",
      expression: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1), where r = annual rate ÷ 1200",
    },
    faqs: [
      {
        question: "What happens if interest rate is 0%?",
        answer: "Zero-interest loans divide principal evenly by the total number of months.",
      },
      {
        question: "Can I enter loan tenure in months instead of years?",
        answer: "Yes! Toggle the Years / Months pill next to Loan Tenure.",
      },
      {
        question: "Why is interest higher in early years of the schedule?",
        answer: "Monthly interest accrues on the remaining principal balance, which is largest at the start of the loan.",
      },
    ],
    relatedSlugs: ["compound-interest-calculator", "simple-interest-calculator", "sip-calculator"],
  },
  {
    slug: "simple-interest-calculator",
    name: "Simple Interest Calculator",
    shortDescription: "Calculate flat interest earned & total maturity amount",
    description:
      "Compute simple interest (I = P × R × T ÷ 100), total repayment or maturity amount, and average monthly interest cleanly.",
    category: "finance",
    icon: "💵",
    color: "orange",
    keywords: ["simple interest", "interest", "principal", "flat rate", "finance"],
    component: () => import("@/components/tools/SimpleInterestCalculator"),
    howItWorks: [
      "Enter the principal amount, annual interest rate (%), and time period in years.",
      "See total interest, maturity balance, and average monthly interest immediately.",
    ],
    formula: {
      title: "Simple Interest",
      expression: "Interest = (P × R × T) ÷ 100   |   Total = P + Interest",
    },
    faqs: [
      {
        question: "How does simple interest differ from compound interest?",
        answer: "Simple interest is calculated only on the original principal, whereas compound interest earns interest on previously accumulated interest as well.",
      },
      {
        question: "Can I enter fractional years like 1.5 or 0.5?",
        answer: "Yes — enter 0.5 for 6 months or 1.5 for 18 months.",
      },
      {
        question: "Where is simple interest typically used?",
        answer: "Short-term notes, Treasury bills, car loans with flat interest, and classroom finance calculations.",
      },
    ],
    relatedSlugs: ["compound-interest-calculator", "emi-calculator", "percentage-calculator"],
  },
  {
    slug: "compound-interest-calculator",
    name: "Compound Interest Calculator",
    shortDescription: "Grow wealth with compounding frequency & monthly additions",
    description:
      "Project long-term investment growth with customizable compounding frequency (daily to annual), optional monthly contributions, and a year-by-year balance table.",
    category: "finance",
    icon: "🌱",
    color: "orange",
    keywords: ["compound interest", "apy", "savings", "investment growth", "compounding"],
    component: () => import("@/components/tools/CompoundInterestCalculator"),
    howItWorks: [
      "Enter your initial deposit, optional monthly contribution, annual rate, and years.",
      "Select how often interest compounds (annually, quarterly, monthly, or daily).",
      "Inspect your final balance, effective APY, and year-by-year growth schedule.",
    ],
    formula: {
      title: "Compound Interest Formula",
      expression: "A = P × (1 + r ÷ n)^(n×t) + monthly contribution future value",
    },
    faqs: [
      {
        question: "What does APY mean?",
        answer: "Annual Percentage Yield (APY) reflects the true yearly return after accounting for intra-year compounding frequency.",
      },
      {
        question: "Can I calculate compound growth with zero initial principal?",
        answer: "Yes! Set Initial Principal to 0 and enter a Monthly Contribution to model recurring savings.",
      },
      {
        question: "Does higher compounding frequency increase returns?",
        answer: "Yes, though the difference between monthly and daily compounding is modest compared to rate and duration.",
      },
    ],
    relatedSlugs: ["sip-calculator", "simple-interest-calculator", "emi-calculator"],
  },
  {
    slug: "sip-calculator",
    name: "SIP Calculator",
    shortDescription: "Estimate Systematic Investment Plan mutual fund returns",
    description:
      "Forecast the future value of monthly Systematic Investment Plan (SIP) investments based on expected annual return rate and time horizon.",
    category: "finance",
    icon: "📈",
    color: "orange",
    keywords: ["sip", "mutual fund", "monthly investment", "wealth", "returns"],
    component: () => import("@/components/tools/SipCalculator"),
    howItWorks: [
      "Enter your monthly SIP investment amount, expected annual return rate, and duration in years.",
      "See your projected corpus, total invested capital, estimated gains, and wealth multiple.",
    ],
    formula: {
      title: "SIP Future Value (Annuity Due)",
      expression: "FV = M × [((1 + i)ⁿ − 1) ÷ i] × (1 + i), where i = rate ÷ 1200",
    },
    faqs: [
      {
        question: "Why does the SIP formula multiply by (1 + i)?",
        answer: "SIP investments are typically debited at the start of each monthly period, so each installment compounds for one full month immediately.",
      },
      {
        question: "Are SIP returns guaranteed?",
        answer: "No — this calculator models steady compounded returns for planning purposes; actual market mutual fund returns fluctuate.",
      },
      {
        question: "How is wealth multiple computed?",
        answer: "Wealth multiple divides your final corpus by total capital invested (e.g., 2.3× means your corpus is 2.3 times what you put in).",
      },
    ],
    relatedSlugs: ["compound-interest-calculator", "emi-calculator", "salary-calculator"],
  },
  {
    slug: "salary-calculator",
    name: "Salary / Hourly Wage Calculator",
    shortDescription: "Convert between hourly, daily, weekly, monthly & annual pay",
    description:
      "Instantly convert an hourly wage, monthly paycheck, or annual salary across all pay frequencies with customizable hours per week and working weeks per year.",
    category: "finance",
    icon: "💼",
    color: "orange",
    keywords: ["salary", "hourly wage", "paycheck", "annual income", "monthly salary"],
    component: () => import("@/components/tools/SalaryCalculator"),
    howItWorks: [
      "Enter your pay amount and select whether it is Hourly, Daily, Weekly, Bi-weekly, Monthly, or Annual.",
      "Adjust Hours/Week (default 40) and Weeks/Year (default 52) if you work part-time or take unpaid leave.",
    ],
    formula: {
      title: "Annual Pay Normalization",
      expression: "Annual = Hourly × Hours/Week × Weeks/Year   |   Monthly = Annual ÷ 12",
    },
    faqs: [
      {
        question: "Are taxes deducted from these numbers?",
        answer: "No, these figures represent gross pre-tax compensation.",
      },
      {
        question: "How many working hours are in a standard 52-week year?",
        answer: "At 40 hours per week for 52 weeks, there are 2,080 working hours in a year.",
      },
      {
        question: "What is the difference between bi-weekly and semi-monthly?",
        answer: "Bi-weekly pays every two weeks (26 paychecks/year), whereas semi-monthly pays twice a month (24 paychecks/year).",
      },
    ],
    relatedSlugs: ["percentage-change-calculator", "simple-interest-calculator", "tip-calculator"],
  },
  {
    slug: "tip-calculator",
    name: "Tip Calculator",
    shortDescription: "Calculate tip, split bills evenly & optional round-up",
    description:
      "Quickly split restaurant or service bills across friends, test tip presets (10%–25%), and optionally round each person's share up to the nearest dollar.",
    category: "helpers",
    icon: "🍽️",
    color: "teal",
    keywords: ["tip", "gratuity", "split bill", "restaurant", "dining"],
    component: () => import("@/components/tools/TipCalculator"),
    howItWorks: [
      "Enter the bill subtotal, choose or type a tip percentage, and set the number of people splitting.",
      "Toggle 'Round up per person' to avoid awkward loose change.",
    ],
    formula: {
      title: "Bill Split Formula",
      expression: "Per Person = (Bill × (1 + Tip% ÷ 100)) ÷ People",
    },
    faqs: [
      {
        question: "What happens to the tip percentage when I enable Round Up?",
        answer: "When per-person shares round up, the badge displays your adjusted effective tip percentage automatically.",
      },
      {
        question: "Should I tip on pre-tax or post-tax bill?",
        answer: "Customarily, tipping is calculated on the pre-tax food and drink subtotal, though either amount works here.",
      },
      {
        question: "Can I use this for a single diner?",
        answer: "Yes — leave Split Between at 1 to see your total tip and grand total.",
      },
    ],
    relatedSlugs: ["discount-calculator", "percentage-calculator", "unit-price-comparison"],
  },
  {
    slug: "discount-calculator",
    name: "Discount Calculator",
    shortDescription: "Calculate sale price, stacked discounts & total savings",
    description:
      "Find the final checkout price after percentage discounts, optional extra coupon stack, and sales tax — and see your exact total savings.",
    category: "helpers",
    icon: "🏷️",
    color: "teal",
    keywords: ["discount", "sale price", "coupon", "savings", "percent off", "shopping"],
    component: () => import("@/components/tools/DiscountCalculator"),
    howItWorks: [
      "Enter the original tag price and primary discount percentage.",
      "Optionally add an extra coupon discount (applied sequentially) and local sales tax.",
    ],
    formula: {
      title: "Sequential Discount Formula",
      expression: "Sale Price = Original × (1 − d₁/100) × (1 − d₂/100)",
    },
    faqs: [
      {
        question: "Why is 25% off plus an extra 10% off equal to 32.5% off instead of 35%?",
        answer: "Retailers apply the extra coupon to the already-reduced price: 0.75 × 0.90 = 0.675 (32.5% total savings).",
      },
      {
        question: "Is sales tax applied before or after discounts?",
        answer: "Sales tax is computed on the discounted sale price before tax.",
      },
      {
        question: "Can I ignore Extra Discount and Sales Tax?",
        answer: "Yes — leave them at 0 for a straightforward single-discount calculation.",
      },
    ],
    relatedSlugs: ["unit-price-comparison", "gst-calculator", "percentage-calculator"],
  },
  {
    slug: "fuel-cost-calculator",
    name: "Fuel Cost Calculator",
    shortDescription: "Estimate road-trip fuel needed & cost per km or mile",
    description:
      "Calculate how much fuel and money a drive will cost using km/L, L/100km, or US MPG fuel efficiency metrics.",
    category: "helpers",
    icon: "⛽",
    color: "teal",
    keywords: ["fuel cost", "gas calculator", "mpg", "road trip", "mileage", "petrol"],
    component: () => import("@/components/tools/FuelCostCalculator"),
    howItWorks: [
      "Enter your trip distance in kilometers or miles.",
      "Choose your vehicle's efficiency format (km/L, L/100km, or MPG) and local fuel price.",
    ],
    formula: {
      title: "Trip Fuel Formula",
      expression: "Fuel Needed = Distance ÷ Efficiency   |   Total Cost = Fuel Needed × Fuel Price",
    },
    faqs: [
      {
        question: "Can I mix miles with km/L or kilometers with MPG?",
        answer: "Yes! Distance automatically converts between kilometers and miles behind the scenes so mixed units stay accurate.",
      },
      {
        question: "Does MPG use US gallons or Imperial gallons?",
        answer: "MPG uses the standard US gallon (3.7854 liters).",
      },
      {
        question: "Does this work for round-trip planning?",
        answer: "Double your one-way distance or multiply the estimated cost by 2 for round-trip budgeting.",
      },
    ],
    relatedSlugs: ["distance-converter", "speed-converter", "unit-price-comparison"],
  },
  {
    slug: "unit-price-comparison",
    name: "Unit Price Comparison",
    shortDescription: "Compare grocery/package sizes to spot the true best deal",
    description:
      "Compare up to three package sizes across mixed units (g vs kg, oz vs lb, mL vs L) to immediately see which option costs less per unit.",
    category: "helpers",
    icon: "🛒",
    color: "teal",
    keywords: ["unit price", "best value", "grocery comparison", "price per gram", "price per ounce"],
    component: () => import("@/components/tools/UnitPriceCalculator"),
    howItWorks: [
      "Pick Weight, Volume, or Count mode at the top.",
      "Enter the price, quantity, and unit for each product option.",
      "ClayTools normalizes every option to a common base unit and crowns the Best Value deal.",
    ],
    formula: {
      title: "Normalized Unit Cost",
      expression: "Unit Price = Item Price ÷ (Quantity × Unit Factor to Base)",
    },
    faqs: [
      {
        question: "Can I compare a 500g pack against a 1kg pack directly?",
        answer: "Yes! Select g for Option A and kg for Option B — both normalize to price per 100g.",
      },
      {
        question: "What does '+12.4% costlier' mean?",
        answer: "It shows how much more expensive that package is per unit compared to the winning best-value option.",
      },
      {
        question: "Can I compare ounces and grams together?",
        answer: "Yes — ounces, pounds, grams, and kilograms all convert accurately within Weight mode.",
      },
    ],
    relatedSlugs: ["discount-calculator", "weight-converter", "volume-converter"],
  },
];
