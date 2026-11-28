import { cleanFloat } from "@/lib/format";

export function calculateTip(
  billAmount: number,
  tipPercent: number,
  people: number,
  roundUpPerPerson = false
):
  | {
      ok: true;
      tipAmount: number;
      totalAmount: number;
      perPerson: number;
      tipPerPerson: number;
      effectiveTipPercent: number;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(billAmount) || billAmount < 0) {
    return { ok: false, error: "Bill amount cannot be negative." };
  }
  if (!Number.isFinite(tipPercent) || tipPercent < 0) {
    return { ok: false, error: "Tip percentage cannot be negative." };
  }
  if (!Number.isInteger(people) || people < 1) {
    return { ok: false, error: "Number of people must be at least 1." };
  }

  const rawTip = (billAmount * tipPercent) / 100;
  let totalAmount = billAmount + rawTip;
  let perPerson = totalAmount / people;

  if (roundUpPerPerson && totalAmount > 0) {
    perPerson = Math.ceil(perPerson);
    totalAmount = perPerson * people;
  }

  const tipAmount = cleanFloat(totalAmount - billAmount, 10);
  const tipPerPerson = cleanFloat(tipAmount / people, 10);
  const effectiveTipPercent =
    billAmount > 0 ? cleanFloat((tipAmount / billAmount) * 100, 6) : tipPercent;

  return {
    ok: true,
    tipAmount,
    totalAmount: cleanFloat(totalAmount, 10),
    perPerson: cleanFloat(perPerson, 10),
    tipPerPerson,
    effectiveTipPercent,
  };
}

export function calculateDiscount(
  originalPrice: number,
  discountPercent: number,
  extraDiscountPercent = 0,
  taxPercent = 0
):
  | {
      ok: true;
      salePriceBeforeTax: number;
      finalPrice: number;
      totalSavings: number;
      taxAmount: number;
      effectiveDiscountPercent: number;
    }
  | { ok: false; error: string } {
  if (originalPrice < 0 || !Number.isFinite(originalPrice)) {
    return { ok: false, error: "Price cannot be negative." };
  }
  if (
    discountPercent < 0 ||
    discountPercent > 100 ||
    extraDiscountPercent < 0 ||
    extraDiscountPercent > 100
  ) {
    return { ok: false, error: "Discount percentage must be between 0% and 100%." };
  }
  if (taxPercent < 0 || !Number.isFinite(taxPercent)) {
    return { ok: false, error: "Tax percentage cannot be negative." };
  }

  const afterFirst = originalPrice * (1 - discountPercent / 100);
  const salePriceBeforeTax = cleanFloat(
    afterFirst * (1 - extraDiscountPercent / 100),
    10
  );
  const totalSavings = cleanFloat(originalPrice - salePriceBeforeTax, 10);
  const taxAmount = cleanFloat(salePriceBeforeTax * (taxPercent / 100), 10);
  const finalPrice = cleanFloat(salePriceBeforeTax + taxAmount, 10);
  const effectiveDiscountPercent =
    originalPrice > 0
      ? cleanFloat((totalSavings / originalPrice) * 100, 6)
      : 0;

  return {
    ok: true,
    salePriceBeforeTax,
    finalPrice,
    totalSavings,
    taxAmount,
    effectiveDiscountPercent,
  };
}

export function calculateGst(
  amount: number,
  gstRatePercent: number,
  mode: "exclusive" | "inclusive"
):
  | {
      ok: true;
      netAmount: number;
      gstAmount: number;
      cgstAmount: number;
      sgstAmount: number;
      grossAmount: number;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: "Amount cannot be negative." };
  }
  if (!Number.isFinite(gstRatePercent) || gstRatePercent < 0) {
    return { ok: false, error: "GST rate cannot be negative." };
  }

  let netAmount: number;
  let grossAmount: number;

  if (mode === "exclusive") {
    netAmount = amount;
    grossAmount = amount * (1 + gstRatePercent / 100);
  } else {
    grossAmount = amount;
    netAmount = amount / (1 + gstRatePercent / 100);
  }

  const gstAmount = grossAmount - netAmount;
  return {
    ok: true,
    netAmount: cleanFloat(netAmount, 10),
    gstAmount: cleanFloat(gstAmount, 10),
    cgstAmount: cleanFloat(gstAmount / 2, 10),
    sgstAmount: cleanFloat(gstAmount / 2, 10),
    grossAmount: cleanFloat(grossAmount, 10),
  };
}

export interface EmiYearRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  endingBalance: number;
}

export function calculateEmi(
  principal: number,
  annualRatePercent: number,
  tenureMonths: number
):
  | {
      ok: true;
      monthlyEmi: number;
      totalPayment: number;
      totalInterest: number;
      principalPercent: number;
      interestPercent: number;
      yearlySchedule: EmiYearRow[];
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(principal) || principal <= 0) {
    return { ok: false, error: "Loan amount must be greater than zero." };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) {
    return { ok: false, error: "Interest rate cannot be negative." };
  }
  if (!Number.isInteger(tenureMonths) || tenureMonths < 1 || tenureMonths > 600) {
    return { ok: false, error: "Loan tenure must be between 1 and 600 months." };
  }

  const monthlyRate = annualRatePercent / 12 / 100;
  let monthlyEmi: number;

  if (monthlyRate === 0) {
    monthlyEmi = principal / tenureMonths;
  } else {
    const factor = Math.pow(1 + monthlyRate, tenureMonths);
    monthlyEmi = (principal * monthlyRate * factor) / (factor - 1);
  }

  const totalPayment = monthlyEmi * tenureMonths;
  const totalInterest = totalPayment - principal;

  // Build yearly amortization summary
  const yearlySchedule: EmiYearRow[] = [];
  let balance = principal;
  let yrPrincipal = 0;
  let yrInterest = 0;

  for (let m = 1; m <= tenureMonths; m++) {
    const interest = balance * monthlyRate;
    const principalPart =
      m === tenureMonths ? balance : Math.min(balance, monthlyEmi - interest);
    balance = m === tenureMonths ? 0 : Math.max(0, balance - principalPart);
    if (balance < 1e-7) balance = 0;
    yrPrincipal += principalPart;
    yrInterest += interest;

    if (m % 12 === 0 || m === tenureMonths) {
      yearlySchedule.push({
        year: Math.ceil(m / 12),
        principalPaid: cleanFloat(yrPrincipal, 10),
        interestPaid: cleanFloat(yrInterest, 10),
        endingBalance: cleanFloat(balance, 10),
      });
      yrPrincipal = 0;
      yrInterest = 0;
    }
  }

  return {
    ok: true,
    monthlyEmi: cleanFloat(monthlyEmi, 10),
    totalPayment: cleanFloat(totalPayment, 10),
    totalInterest: cleanFloat(totalInterest, 10),
    principalPercent: cleanFloat((principal / totalPayment) * 100, 5),
    interestPercent: cleanFloat((totalInterest / totalPayment) * 100, 5),
    yearlySchedule,
  };
}

export function calculateSimpleInterest(
  principal: number,
  annualRatePercent: number,
  years: number
):
  | {
      ok: true;
      interest: number;
      totalAmount: number;
      monthlyInterest: number;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(principal) || principal < 0) {
    return { ok: false, error: "Principal cannot be negative." };
  }
  if (!Number.isFinite(annualRatePercent) || annualRatePercent < 0) {
    return { ok: false, error: "Rate cannot be negative." };
  }
  if (!Number.isFinite(years) || years < 0) {
    return { ok: false, error: "Time period cannot be negative." };
  }

  const interest = cleanFloat((principal * annualRatePercent * years) / 100, 10);
  const totalAmount = cleanFloat(principal + interest, 10);
  const monthlyInterest =
    years > 0 ? cleanFloat(interest / (years * 12), 10) : 0;

  return { ok: true, interest, totalAmount, monthlyInterest };
}

export function calculateCompoundInterest(
  principal: number,
  annualRatePercent: number,
  years: number,
  compoundingPerYear = 12,
  monthlyContribution = 0
):
  | {
      ok: true;
      finalBalance: number;
      totalContributed: number;
      totalInterest: number;
      effectiveAnnualRate: number;
      yearlyBreakdown: Array<{ year: number; balance: number; interest: number }>;
    }
  | { ok: false; error: string } {
  if (principal < 0 || !Number.isFinite(principal)) {
    return { ok: false, error: "Initial principal cannot be negative." };
  }
  if (annualRatePercent < 0 || !Number.isFinite(annualRatePercent)) {
    return { ok: false, error: "Annual rate cannot be negative." };
  }
  if (years <= 0 || years > 100 || !Number.isFinite(years)) {
    return { ok: false, error: "Investment duration must be between 0 and 100 years." };
  }
  if (monthlyContribution < 0 || !Number.isFinite(monthlyContribution)) {
    return { ok: false, error: "Monthly contribution cannot be negative." };
  }

  const r = annualRatePercent / 100;
  const n = compoundingPerYear;

  const principalGrowth = principal * Math.pow(1 + r / n, n * years);
  let contributionGrowth = 0;

  if (monthlyContribution > 0) {
    const effectiveMonthlyRate = Math.pow(1 + r / n, n / 12) - 1;
    const totalMonths = years * 12;
    if (effectiveMonthlyRate === 0) {
      contributionGrowth = monthlyContribution * totalMonths;
    } else {
      contributionGrowth =
        monthlyContribution *
        ((Math.pow(1 + effectiveMonthlyRate, totalMonths) - 1) /
          effectiveMonthlyRate);
    }
  }

  const finalBalance = cleanFloat(principalGrowth + contributionGrowth, 10);
  const totalContributed = cleanFloat(principal + monthlyContribution * 12 * years, 10);
  const totalInterest = cleanFloat(finalBalance - totalContributed, 10);
  const effectiveAnnualRate = cleanFloat((Math.pow(1 + r / n, n) - 1) * 100, 6);

  const wholeYears = Math.floor(years);
  const yearlyBreakdown: Array<{ year: number; balance: number; interest: number }> = [];
  for (let y = 1; y <= wholeYears; y++) {
    const pY = principal * Math.pow(1 + r / n, n * y);
    let cY = 0;
    if (monthlyContribution > 0) {
      const mRate = Math.pow(1 + r / n, n / 12) - 1;
      cY =
        mRate === 0
          ? monthlyContribution * y * 12
          : monthlyContribution * ((Math.pow(1 + mRate, y * 12) - 1) / mRate);
    }
    const bal = cleanFloat(pY + cY, 10);
    const contrib = principal + monthlyContribution * 12 * y;
    yearlyBreakdown.push({
      year: y,
      balance: bal,
      interest: cleanFloat(bal - contrib, 10),
    });
  }

  return {
    ok: true,
    finalBalance,
    totalContributed,
    totalInterest,
    effectiveAnnualRate,
    yearlyBreakdown,
  };
}

export function calculateSip(
  monthlyInvestment: number,
  annualReturnPercent: number,
  years: number
):
  | {
      ok: true;
      futureValue: number;
      investedAmount: number;
      estimatedReturns: number;
      wealthMultiple: number;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(monthlyInvestment) || monthlyInvestment <= 0) {
    return { ok: false, error: "Monthly SIP amount must be greater than zero." };
  }
  if (!Number.isFinite(annualReturnPercent) || annualReturnPercent < 0) {
    return { ok: false, error: "Expected return rate cannot be negative." };
  }
  if (!Number.isFinite(years) || years <= 0 || years > 60) {
    return { ok: false, error: "Investment duration must be between 1 and 60 years." };
  }

  const months = Math.round(years * 12);
  const i = annualReturnPercent / 12 / 100;
  const investedAmount = cleanFloat(monthlyInvestment * months, 10);

  let futureValue: number;
  if (i === 0) {
    futureValue = investedAmount;
  } else {
    futureValue =
      monthlyInvestment * ((Math.pow(1 + i, months) - 1) / i) * (1 + i);
  }

  const estimatedReturns = cleanFloat(futureValue - investedAmount, 10);
  const wealthMultiple = cleanFloat(futureValue / investedAmount, 4);

  return {
    ok: true,
    futureValue: cleanFloat(futureValue, 10),
    investedAmount,
    estimatedReturns,
    wealthMultiple,
  };
}

export type SalaryBasis = "hourly" | "daily" | "weekly" | "biweekly" | "monthly" | "annual";

export function calculateSalaryBreakdown(
  amount: number,
  basis: SalaryBasis,
  hoursPerWeek = 40,
  weeksPerYear = 52
):
  | {
      ok: true;
      hourly: number;
      daily: number;
      weekly: number;
      biweekly: number;
      monthly: number;
      annual: number;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(amount) || amount < 0) {
    return { ok: false, error: "Wage amount cannot be negative." };
  }
  if (!Number.isFinite(hoursPerWeek) || hoursPerWeek <= 0 || hoursPerWeek > 168) {
    return { ok: false, error: "Hours per week must be between 1 and 168." };
  }
  if (!Number.isFinite(weeksPerYear) || weeksPerYear <= 0 || weeksPerYear > 52.18) {
    return { ok: false, error: "Weeks per year must be between 1 and 52." };
  }

  const hoursPerYear = hoursPerWeek * weeksPerYear;
  let annual = 0;

  switch (basis) {
    case "hourly":
      annual = amount * hoursPerYear;
      break;
    case "daily":
      annual = amount * 5 * weeksPerYear;
      break;
    case "weekly":
      annual = amount * weeksPerYear;
      break;
    case "biweekly":
      annual = amount * (weeksPerYear / 2);
      break;
    case "monthly":
      annual = amount * 12;
      break;
    case "annual":
      annual = amount;
      break;
  }

  return {
    ok: true,
    hourly: cleanFloat(annual / hoursPerYear, 10),
    daily: cleanFloat(annual / (5 * weeksPerYear), 10),
    weekly: cleanFloat(annual / weeksPerYear, 10),
    biweekly: cleanFloat(annual / (weeksPerYear / 2), 10),
    monthly: cleanFloat(annual / 12, 10),
    annual: cleanFloat(annual, 10),
  };
}

export function calculateFuelCost(
  distance: number,
  distanceUnit: "km" | "mi",
  efficiency: number,
  efficiencyMode: "km-per-l" | "l-per-100km" | "mpg",
  fuelPricePerUnit: number
):
  | {
      ok: true;
      fuelNeededLiters: number;
      fuelNeededGallons: number;
      totalCost: number;
      costPerDistanceUnit: number;
    }
  | { ok: false; error: string } {
  if (!Number.isFinite(distance) || distance < 0) {
    return { ok: false, error: "Distance cannot be negative." };
  }
  if (!Number.isFinite(efficiency) || efficiency <= 0) {
    return { ok: false, error: "Fuel efficiency must be greater than zero." };
  }
  if (!Number.isFinite(fuelPricePerUnit) || fuelPricePerUnit < 0) {
    return { ok: false, error: "Fuel price cannot be negative." };
  }

  const distanceKm = distanceUnit === "km" ? distance : distance * 1.609344;
  const distanceMiles = distanceUnit === "mi" ? distance : distance / 1.609344;

  let fuelNeededLiters = 0;
  if (efficiencyMode === "km-per-l") {
    fuelNeededLiters = distanceKm / efficiency;
  } else if (efficiencyMode === "l-per-100km") {
    fuelNeededLiters = (distanceKm / 100) * efficiency;
  } else {
    // US MPG
    const gallons = distanceMiles / efficiency;
    fuelNeededLiters = gallons * 3.785411784;
  }

  const fuelNeededGallons = fuelNeededLiters / 3.785411784;
  const billedUnits = efficiencyMode === "mpg" ? fuelNeededGallons : fuelNeededLiters;
  const totalCost = billedUnits * fuelPricePerUnit;
  const costPerDistanceUnit = distance > 0 ? totalCost / distance : 0;

  return {
    ok: true,
    fuelNeededLiters: cleanFloat(fuelNeededLiters, 10),
    fuelNeededGallons: cleanFloat(fuelNeededGallons, 10),
    totalCost: cleanFloat(totalCost, 10),
    costPerDistanceUnit: cleanFloat(costPerDistanceUnit, 10),
  };
}

export interface UnitPriceItemInput {
  id: string;
  label: string;
  price: number;
  quantity: number;
  unitFactorToBase: number;
}

export interface UnitPriceComparisonItem extends UnitPriceItemInput {
  unitPricePerBase: number;
  isBestValue: boolean;
  percentMoreThanBest: number;
}

export function compareUnitPrices(
  items: UnitPriceItemInput[]
):
  | { ok: true; ranked: UnitPriceComparisonItem[]; bestId: string }
  | { ok: false; error: string } {
  if (items.length < 2) {
    return { ok: false, error: "Provide at least 2 options to compare." };
  }

  const evaluated: UnitPriceComparisonItem[] = [];
  for (const item of items) {
    if (!Number.isFinite(item.price) || item.price < 0) {
      return { ok: false, error: `${item.label}: price cannot be negative.` };
    }
    if (!Number.isFinite(item.quantity) || item.quantity <= 0) {
      return { ok: false, error: `${item.label}: quantity must be greater than zero.` };
    }
    const baseQty = item.quantity * item.unitFactorToBase;
    evaluated.push({
      ...item,
      unitPricePerBase: cleanFloat(item.price / baseQty, 12),
      isBestValue: false,
      percentMoreThanBest: 0,
    });
  }

  const bestPrice = Math.min(...evaluated.map((e) => e.unitPricePerBase));
  let bestId = evaluated[0].id;
  for (const row of evaluated) {
    if (row.unitPricePerBase === bestPrice) {
      row.isBestValue = true;
      bestId = row.id;
      row.percentMoreThanBest = 0;
    } else if (bestPrice > 0) {
      row.percentMoreThanBest = cleanFloat(
        ((row.unitPricePerBase - bestPrice) / bestPrice) * 100,
        4
      );
    }
  }

  return { ok: true, ranked: evaluated, bestId };
}
