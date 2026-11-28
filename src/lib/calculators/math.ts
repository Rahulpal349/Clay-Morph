import { cleanFloat } from "@/lib/format";

export type AngleMode = "deg" | "rad";

interface Token {
  type: "number" | "ident" | "op" | "lparen" | "rparen" | "comma";
  value: string;
}

function tokenizeExpression(expr: string): Token[] {
  const tokens: Token[] = [];
  const input = expr
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, "pi");

  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i++;
      continue;
    }

    if (/\d/.test(ch) || (ch === "." && /\d/.test(input[i + 1] ?? ""))) {
      let numStr = "";
      let dotCount = 0;
      while (i < input.length && (/\d/.test(input[i]) || input[i] === ".")) {
        if (input[i] === ".") {
          dotCount++;
          if (dotCount > 1) throw new Error("Invalid decimal number.");
        }
        numStr += input[i++];
      }
      // Scientific notation e.g. 1e5 or 1e-3
      if (
        (input[i] === "e" || input[i] === "E") &&
        (/\d/.test(input[i + 1] ?? "") ||
          ((input[i + 1] === "+" || input[i + 1] === "-") &&
            /\d/.test(input[i + 2] ?? "")))
      ) {
        numStr += input[i++];
        if (input[i] === "+" || input[i] === "-") numStr += input[i++];
        while (i < input.length && /\d/.test(input[i])) {
          numStr += input[i++];
        }
      }
      tokens.push({ type: "number", value: numStr });
      continue;
    }

    if (/[a-zA-Z_]/.test(ch)) {
      let ident = "";
      while (i < input.length && /[a-zA-Z0-9_]/.test(input[i])) {
        ident += input[i++];
      }
      tokens.push({ type: "ident", value: ident.toLowerCase() });
      continue;
    }

    if (ch === "(") {
      tokens.push({ type: "lparen", value: "(" });
      i++;
      continue;
    }
    if (ch === ")") {
      tokens.push({ type: "rparen", value: ")" });
      i++;
      continue;
    }
    if (ch === ",") {
      tokens.push({ type: "comma", value: "," });
      i++;
      continue;
    }
    if ("+-*/^%!".includes(ch)) {
      tokens.push({ type: "op", value: ch });
      i++;
      continue;
    }

    throw new Error(`Unexpected character "${ch}" in expression.`);
  }
  return tokens;
}

function factorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("Factorial is only defined for non-negative integers.");
  }
  if (n > 170) throw new Error("Result exceeds numeric limit.");
  let acc = 1;
  for (let i = 2; i <= n; i++) acc *= i;
  return acc;
}

/**
 * Safe recursive-descent mathematical expression evaluator (no eval/Function).
 */
export function evaluateMathExpression(
  expression: string,
  angleMode: AngleMode = "deg"
): { ok: true; value: number } | { ok: false; error: string } {
  const trimmed = expression.trim();
  if (!trimmed) {
    return { ok: false, error: "Enter an expression to calculate." };
  }

  try {
    const tokens = tokenizeExpression(trimmed);
    let pos = 0;

    const peek = () => tokens[pos];
    const consume = () => tokens[pos++];

    const toRad = (x: number) => (angleMode === "deg" ? (x * Math.PI) / 180 : x);
    const fromRad = (x: number) =>
      angleMode === "deg" ? (x * 180) / Math.PI : x;

    const parseExpression = (): number => parseAddSub();

    const parseAddSub = (): number => {
      let left = parseMulDiv();
      while (peek()?.type === "op" && (peek()?.value === "+" || peek()?.value === "-")) {
        const op = consume().value;
        const right = parseMulDiv();
        left = op === "+" ? left + right : left - right;
      }
      return left;
    };

    const parseMulDiv = (): number => {
      let left = parsePower();
      while (
        peek()?.type === "op" &&
        (peek()?.value === "*" || peek()?.value === "/" || peek()?.value === "%")
      ) {
        const op = consume().value;
        const right = parsePower();
        if (op === "*") left = left * right;
        else if (op === "/") {
          if (right === 0) throw new Error("Cannot divide by zero.");
          left = left / right;
        } else {
          if (right === 0) throw new Error("Cannot divide by zero.");
          left = left % right;
        }
      }
      return left;
    };

    const parsePower = (): number => {
      const base = parseUnary();
      if (peek()?.type === "op" && peek()?.value === "^") {
        consume();
        const exponent = parsePower();
        return Math.pow(base, exponent);
      }
      return base;
    };

    const parseUnary = (): number => {
      if (peek()?.type === "op" && (peek()?.value === "+" || peek()?.value === "-")) {
        const op = consume().value;
        const val = parseUnary();
        return op === "-" ? -val : val;
      }
      return parsePostfix();
    };

    const parsePostfix = (): number => {
      let val = parsePrimary();
      while (peek()?.type === "op" && peek()?.value === "!") {
        consume();
        val = factorial(val);
      }
      return val;
    };

    const applyFunction = (name: string, args: number[]): number => {
      if (args.length === 0) throw new Error(`Function ${name}() needs an argument.`);
      const x = args[0];
      switch (name) {
        case "sin":
          return Math.sin(toRad(x));
        case "cos":
          return Math.cos(toRad(x));
        case "tan": {
          const r = toRad(x);
          if (Math.abs(Math.cos(r)) < 1e-12) throw new Error("tan is undefined at this angle.");
          return Math.tan(r);
        }
        case "asin":
          if (x < -1 || x > 1) throw new Error("asin domain is [-1, 1].");
          return fromRad(Math.asin(x));
        case "acos":
          if (x < -1 || x > 1) throw new Error("acos domain is [-1, 1].");
          return fromRad(Math.acos(x));
        case "atan":
          return fromRad(Math.atan(x));
        case "sqrt":
          if (x < 0) throw new Error("Cannot take square root of a negative number.");
          return Math.sqrt(x);
        case "cbrt":
          return Math.cbrt(x);
        case "log":
          if (x <= 0) throw new Error("log10 domain is > 0.");
          return Math.log10(x);
        case "ln":
          if (x <= 0) throw new Error("ln domain is > 0.");
          return Math.log(x);
        case "exp":
          return Math.exp(x);
        case "abs":
          return Math.abs(x);
        case "floor":
          return Math.floor(x);
        case "ceil":
          return Math.ceil(x);
        case "round":
          return Math.round(x);
        case "pow":
          if (args.length < 2) throw new Error("pow(a, b) requires 2 arguments.");
          return Math.pow(args[0], args[1]);
        default:
          throw new Error(`Unknown function "${name}".`);
      }
    };

    const parsePrimary = (): number => {
      const tok = peek();
      if (!tok) throw new Error("Unexpected end of expression.");

      if (tok.type === "number") {
        consume();
        const num = Number(tok.value);
        if (!Number.isFinite(num)) throw new Error("Number out of range.");
        // Implicit multiplication like 2pi or 2(3)
        if (peek()?.type === "lparen" || peek()?.type === "ident") {
          return num * parsePrimary();
        }
        return num;
      }

      if (tok.type === "ident") {
        consume();
        if (tok.value === "pi") return Math.PI;
        if (tok.value === "e") return Math.E;

        if (peek()?.type !== "lparen") {
          throw new Error(`Expected "(" after function "${tok.value}".`);
        }
        consume(); // '('
        const args: number[] = [];
        if (peek()?.type !== "rparen") {
          args.push(parseExpression());
          while (peek()?.type === "comma") {
            consume();
            args.push(parseExpression());
          }
        }
        if (peek()?.type !== "rparen") {
          throw new Error(`Missing closing ")" for ${tok.value}().`);
        }
        consume(); // ')'
        return applyFunction(tok.value, args);
      }

      if (tok.type === "lparen") {
        consume();
        const inner = parseExpression();
        if (peek()?.type !== "rparen") {
          throw new Error("Missing closing parenthesis ')'.");
        }
        consume();
        if (peek()?.type === "lparen" || peek()?.type === "number" || peek()?.type === "ident") {
          return inner * parsePrimary();
        }
        return inner;
      }

      throw new Error(`Unexpected token "${tok.value}".`);
    };

    const rawResult = parseExpression();
    if (pos < tokens.length) {
      throw new Error(`Unexpected token "${tokens[pos].value}".`);
    }
    if (!Number.isFinite(rawResult)) {
      throw new Error("Result is undefined or too large.");
    }
    return { ok: true, value: cleanFloat(rawResult, 12) };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Invalid expression.",
    };
  }
}

export type PercentageMode = "percent-of" | "is-what-percent" | "percent-change-by";

export function calculatePercentage(
  mode: PercentageMode,
  a: number,
  b: number
): { ok: true; value: number; explanation: string } | { ok: false; error: string } {
  if (!Number.isFinite(a) || !Number.isFinite(b)) {
    return { ok: false, error: "Please enter valid numbers." };
  }

  if (mode === "percent-of") {
    const val = cleanFloat((a / 100) * b, 12);
    return { ok: true, value: val, explanation: `${a}% of ${b} = ${val}` };
  }

  if (mode === "is-what-percent") {
    if (b === 0) {
      return { ok: false, error: "The whole value cannot be zero." };
    }
    const val = cleanFloat((a / b) * 100, 12);
    return { ok: true, value: val, explanation: `${a} is ${val}% of ${b}` };
  }

  const val = cleanFloat(a * (1 + b / 100), 12);
  const label = b >= 0 ? "increased" : "decreased";
  return {
    ok: true,
    value: val,
    explanation: `${a} ${label} by ${Math.abs(b)}% = ${val}`,
  };
}

export function calculatePercentageChange(
  fromVal: number,
  toVal: number
):
  | {
      ok: true;
      percentChange: number;
      absoluteDiff: number;
      direction: "increase" | "decrease" | "none";
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(fromVal) || !Number.isFinite(toVal)) {
    return { ok: false, error: "Please enter valid starting and ending values." };
  }
  if (fromVal === 0) {
    return {
      ok: false,
      error: "Initial value cannot be zero when computing percentage change.",
    };
  }
  const absoluteDiff = cleanFloat(toVal - fromVal, 12);
  const percentChange = cleanFloat(((toVal - fromVal) / Math.abs(fromVal)) * 100, 12);
  const direction =
    absoluteDiff > 0 ? "increase" : absoluteDiff < 0 ? "decrease" : "none";
  return { ok: true, percentChange, absoluteDiff, direction };
}

export interface AverageStatsResult {
  count: number;
  sum: number;
  mean: number;
  median: number;
  modes: number[];
  min: number;
  max: number;
  range: number;
  stdDevPopulation: number;
  stdDevSample: number;
}

export function calculateAverageStats(
  rawInput: string
): { ok: true; result: AverageStatsResult } | { ok: false; error: string } {
  const parts = rawInput
    .split(/[\s,;]+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (parts.length === 0) {
    return {
      ok: false,
      error: "Enter numbers separated by spaces, commas, or new lines.",
    };
  }

  const numbers: number[] = [];
  for (const part of parts) {
    const n = Number(part);
    if (!Number.isFinite(n)) {
      return { ok: false, error: `"${part}" is not a valid number.` };
    }
    numbers.push(n);
  }

  const sorted = [...numbers].sort((x, y) => x - y);
  const count = numbers.length;
  const sum = cleanFloat(numbers.reduce((acc, v) => acc + v, 0), 12);
  const mean = cleanFloat(sum / count, 12);

  const mid = Math.floor(count / 2);
  const median =
    count % 2 === 0
      ? cleanFloat((sorted[mid - 1] + sorted[mid]) / 2, 12)
      : cleanFloat(sorted[mid], 12);

  const freq = new Map<number, number>();
  let maxFreq = 0;
  for (const n of numbers) {
    const next = (freq.get(n) ?? 0) + 1;
    freq.set(n, next);
    if (next > maxFreq) maxFreq = next;
  }

  const modes =
    maxFreq > 1
      ? Array.from(freq.entries())
          .filter(([, f]) => f === maxFreq)
          .map(([val]) => val)
      : [];

  const min = sorted[0];
  const max = sorted[sorted.length - 1];
  const range = cleanFloat(max - min, 12);

  const sqDiffSum = numbers.reduce((acc, v) => acc + Math.pow(v - mean, 2), 0);
  const stdDevPopulation = cleanFloat(Math.sqrt(sqDiffSum / count), 12);
  const stdDevSample =
    count > 1 ? cleanFloat(Math.sqrt(sqDiffSum / (count - 1)), 12) : 0;

  return {
    ok: true,
    result: {
      count,
      sum,
      mean,
      median,
      modes,
      min,
      max,
      range,
      stdDevPopulation,
      stdDevSample,
    },
  };
}

export function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

export function solveRatio(
  values: { a?: number; b?: number; c?: number; d?: number }
):
  | {
      ok: true;
      a: number;
      b: number;
      c: number;
      d: number;
      solvedField: "a" | "b" | "c" | "d";
      simplified: string;
    }
  | { ok: false; error: string } {
  const { a, b, c, d } = values;
  const missing = (["a", "b", "c", "d"] as const).filter(
    (k) => values[k] === undefined || !Number.isFinite(values[k])
  );

  if (missing.length !== 1) {
    return {
      ok: false,
      error: "Leave exactly 1 of the 4 ratio fields blank to solve for it.",
    };
  }

  const target = missing[0];
  let resA = a ?? 0;
  let resB = b ?? 0;
  let resC = c ?? 0;
  let resD = d ?? 0;

  if (target === "d") {
    if (resA === 0) return { ok: false, error: "A cannot be zero." };
    resD = cleanFloat((resB * resC) / resA, 12);
  } else if (target === "c") {
    if (resB === 0) return { ok: false, error: "B cannot be zero." };
    resC = cleanFloat((resA * resD) / resB, 12);
  } else if (target === "b") {
    if (resC === 0) return { ok: false, error: "C cannot be zero." };
    resB = cleanFloat((resA * resD) / resC, 12);
  } else {
    if (resD === 0) return { ok: false, error: "D cannot be zero." };
    resA = cleanFloat((resB * resC) / resD, 12);
  }

  let simplified = `${resA} : ${resB}`;
  if (Number.isInteger(resA) && Number.isInteger(resB) && resB !== 0) {
    const divisor = gcd(resA, resB);
    simplified = `${resA / divisor} : ${resB / divisor}`;
  }

  return {
    ok: true,
    a: resA,
    b: resB,
    c: resC,
    d: resD,
    solvedField: target,
    simplified,
  };
}

export type FractionOp = "add" | "sub" | "mul" | "div";

export interface FractionResult {
  numerator: number;
  denominator: number;
  decimal: number;
  mixedWhole: number;
  mixedRemainder: number;
  isWhole: boolean;
}

export function calculateFraction(
  n1: number,
  d1: number,
  op: FractionOp,
  n2: number,
  d2: number
): { ok: true; result: FractionResult } | { ok: false; error: string } {
  if (![n1, d1, n2, d2].every((x) => Number.isInteger(x))) {
    return { ok: false, error: "Use whole numbers for numerators and denominators." };
  }
  if (d1 === 0 || d2 === 0) {
    return { ok: false, error: "Denominators cannot be zero." };
  }
  if (op === "div" && n2 === 0) {
    return { ok: false, error: "Cannot divide by a zero fraction." };
  }

  let num = 0;
  let den = 1;

  switch (op) {
    case "add":
      num = n1 * d2 + n2 * d1;
      den = d1 * d2;
      break;
    case "sub":
      num = n1 * d2 - n2 * d1;
      den = d1 * d2;
      break;
    case "mul":
      num = n1 * n2;
      den = d1 * d2;
      break;
    case "div":
      num = n1 * d2;
      den = d1 * n2;
      break;
  }

  if (den < 0) {
    num = -num;
    den = -den;
  }

  const divisor = gcd(num, den);
  const simpNum = num === 0 ? 0 : num / divisor;
  const simpDen = num === 0 ? 1 : den / divisor;

  const decimal = cleanFloat(simpNum / simpDen, 12);
  const absNum = Math.abs(simpNum);
  const mixedWhole =
    simpNum < 0 ? -Math.floor(absNum / simpDen) : Math.floor(absNum / simpDen);
  const mixedRemainder = absNum % simpDen;

  return {
    ok: true,
    result: {
      numerator: simpNum,
      denominator: simpDen,
      decimal,
      mixedWhole,
      mixedRemainder,
      isWhole: simpDen === 1 || simpNum === 0,
    },
  };
}

export function calculateRoot(
  value: number,
  degree = 2
):
  | {
      ok: true;
      root: number;
      square: number;
      isPerfectPower: boolean;
      simplifiedRadical?: string;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(value) || !Number.isInteger(degree) || degree < 2) {
    return { ok: false, error: "Enter a finite number and an integer root degree ≥ 2." };
  }

  if (value < 0 && degree % 2 === 0) {
    return {
      ok: false,
      error: `Even roots (like √x) require a non-negative real number.`,
    };
  }

  const sign = value < 0 ? -1 : 1;
  const abs = Math.abs(value);
  const root = cleanFloat(sign * Math.pow(abs, 1 / degree), 12);
  const square = cleanFloat(value * value, 12);
  const roundedRoot = Math.round(root);
  const isPerfectPower = Math.pow(roundedRoot, degree) === value;

  let simplifiedRadical: string | undefined;
  if (degree === 2 && Number.isInteger(value) && value > 0 && value <= 100000) {
    let outside = 1;
    let inside = value;
    for (let f = 2; f * f <= inside; f++) {
      while (inside % (f * f) === 0) {
        outside *= f;
        inside /= f * f;
      }
    }
    if (inside === 1) {
      simplifiedRadical = `${outside}`;
    } else if (outside > 1) {
      simplifiedRadical = `${outside}√${inside}`;
    } else {
      simplifiedRadical = `√${inside}`;
    }
  }

  return {
    ok: true,
    root,
    square,
    isPerfectPower,
    simplifiedRadical,
  };
}
