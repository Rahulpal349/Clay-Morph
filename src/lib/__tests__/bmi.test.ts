import { describe, expect, it } from "vitest";
import {
  calculateBmiImperial,
  calculateBmiMetric,
  classifyBmi,
} from "@/lib/calculators/bmi";

describe("BMI Calculator Engine", () => {
  it("calculates accurate metric BMI and healthy weight range", () => {
    const res = calculateBmiMetric("175", "70");
    expect(res.ok).toBe(true);
    if (!res.ok) return;

    expect(res.result.bmi).toBe(22.9);
    expect(res.result.category.id).toBe("normal");
    expect(res.result.healthyWeightRangeKg.min).toBe(56.7);
    expect(res.result.healthyWeightRangeKg.max).toBe(76.3);
  });

  it("classifies WHO BMI boundary values accurately", () => {
    expect(classifyBmi(18.4).id).toBe("underweight");
    expect(classifyBmi(18.5).id).toBe("normal");
    expect(classifyBmi(24.9).id).toBe("normal");
    expect(classifyBmi(25.0).id).toBe("overweight");
    expect(classifyBmi(29.9).id).toBe("overweight");
    expect(classifyBmi(30.0).id).toBe("obese");
  });

  it("agrees between metric and imperial inputs", () => {
    // 180 cm = 70.86614 in (5 ft 10.86614 in), 75 kg = 165.3467 lbs
    const metric = calculateBmiMetric("180", "75");
    const imperial = calculateBmiImperial("5", "10.86614", "165.3467");

    expect(metric.ok).toBe(true);
    expect(imperial.ok).toBe(true);
    if (!metric.ok || !imperial.ok) return;

    expect(metric.result.bmi).toBe(23.1);
    expect(imperial.result.bmi).toBe(23.1);
  });

  it("handles edge cases like zero, negative, and empty values safely", () => {
    expect(calculateBmiMetric("0", "70").ok).toBe(false);
    expect(calculateBmiMetric("175", "-5").ok).toBe(false);
    expect(calculateBmiMetric("", "70").ok).toBe(false);
    expect(calculateBmiImperial("0", "5", "150").ok).toBe(false);
    expect(calculateBmiImperial("5", "9", "0").ok).toBe(false);
  });
});
