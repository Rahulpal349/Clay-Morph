import { describe, expect, it } from "vitest";
import {
  calculateCompoundInterest,
  calculateDiscount,
  calculateEmi,
  calculateFuelCost,
  calculateGst,
  calculateSalaryBreakdown,
  calculateSimpleInterest,
  calculateSip,
  calculateTip,
  compareUnitPrices,
} from "@/lib/calculators/finance";

describe("Finance & Everyday Helper Engines", () => {
  it("calculates tip, stacked discount, and inclusive/exclusive GST accurately", () => {
    const tip = calculateTip(100, 20, 4, false);
    expect(tip).toMatchObject({
      ok: true,
      tipAmount: 20,
      totalAmount: 120,
      perPerson: 30,
    });

    const disc = calculateDiscount(100, 20, 10, 0);
    expect(disc).toMatchObject({
      ok: true,
      finalPrice: 72,
      totalSavings: 28,
      effectiveDiscountPercent: 28,
    });

    const gstEx = calculateGst(1000, 18, "exclusive");
    expect(gstEx).toMatchObject({
      ok: true,
      netAmount: 1000,
      gstAmount: 180,
      cgstAmount: 90,
      sgstAmount: 90,
      grossAmount: 1180,
    });

    const gstInc = calculateGst(1180, 18, "inclusive");
    expect(gstInc).toMatchObject({
      ok: true,
      netAmount: 1000,
      gstAmount: 180,
      grossAmount: 1180,
    });
  });

  it("computes EMI, Simple Interest, Compound Interest, and SIP accurately", () => {
    const zeroInterestEmi = calculateEmi(12000, 0, 12);
    expect(zeroInterestEmi).toMatchObject({
      ok: true,
      monthlyEmi: 1000,
      totalInterest: 0,
      totalPayment: 12000,
    });

    const emi = calculateEmi(100000, 12, 12);
    expect(emi.ok).toBe(true);
    if (emi.ok) {
      expect(emi.monthlyEmi).toBeCloseTo(8884.88, 2);
      expect(emi.yearlySchedule[0].endingBalance).toBe(0);
    }

    const si = calculateSimpleInterest(10000, 5, 2);
    expect(si).toMatchObject({ ok: true, interest: 1000, totalAmount: 11000 });

    const ci = calculateCompoundInterest(1000, 10, 2, 1, 0);
    expect(ci).toMatchObject({ ok: true, finalBalance: 1210, totalInterest: 210 });

    const sip = calculateSip(1000, 0, 1);
    expect(sip).toMatchObject({
      ok: true,
      futureValue: 12000,
      investedAmount: 12000,
      estimatedReturns: 0,
    });
  });

  it("calculates salary breakdowns, fuel costs, and unit price comparisons", () => {
    const salary = calculateSalaryBreakdown(25, "hourly", 40, 52);
    expect(salary).toMatchObject({
      ok: true,
      hourly: 25,
      weekly: 1000,
      annual: 52000,
    });

    const fuel = calculateFuelCost(150, "km", 15, "km-per-l", 2);
    expect(fuel).toMatchObject({
      ok: true,
      fuelNeededLiters: 10,
      totalCost: 20,
    });

    const cmp = compareUnitPrices([
      { id: "a", label: "500g", price: 5, quantity: 500, unitFactorToBase: 1 },
      { id: "b", label: "1kg", price: 8, quantity: 1, unitFactorToBase: 1000 },
    ]);
    expect(cmp.ok).toBe(true);
    if (cmp.ok) {
      expect(cmp.bestId).toBe("b");
      expect(cmp.ranked[0].percentMoreThanBest).toBe(25);
    }
  });
});
