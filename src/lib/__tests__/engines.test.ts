import { describe, expect, it } from "vitest";
import { GAMES_CONFIG } from "@/config/games.config";
import {
  ShuffleBag,
  cryptoRandomInt,
  getLocalDateKey,
  pickSeededItem,
} from "@/lib/engines/random";
import {
  evaluateAstigmatismScore,
  evaluateBlindSpotScore,
  evaluateChimpScore,
  evaluateColorBlindScore,
  evaluateEyeSharpnessScore,
  evaluateIllusionScore,
  evaluateMentalMathScore,
  evaluateNumberMemoryScore,
  evaluateReactionScore,
  evaluateSequenceMemoryScore,
  evaluateStroopScore,
  evaluateTimePerceptionScore,
  evaluateWheelSession,
} from "@/lib/engines/score-engine";
import {
  checkContextualEasterEggs,
  drawNonRepeatingResultMessage,
  getDailyChallenge,
  getSoundEnabled,
} from "@/lib/engines/surprise-engine";

describe("Core Game & Surprise Engines", () => {
  it("enforces at least 15 unique result messages per score tier in central config", () => {
    for (const cfg of Object.values(GAMES_CONFIG)) {
      expect(cfg.privacyNote.length).toBeGreaterThan(10);
      expect(cfg.rules.length).toBeGreaterThanOrEqual(3);
      expect(cfg.howWeCalculateScore.formula.length).toBeGreaterThan(5);

      for (const tier of cfg.scoreTiers) {
        expect(tier.messages.length).toBeGreaterThanOrEqual(15);
        expect(new Set(tier.messages).size).toBe(tier.messages.length);
      }
    }
    expect(Object.keys(GAMES_CONFIG).length).toBe(13);
    const healthIds = [
      "color-blind-test",
      "eye-sharpness-test",
      "astigmatism-test",
      "blind-spot-test",
    ] as const;
    for (const id of healthIds) {
      expect(GAMES_CONFIG[id].isHealthRelated).toBe(true);
      expect(GAMES_CONFIG[id].disclaimer).toContain("not a medical diagnosis");
    }
  });

  it("provides unbiased crypto integers and zero-repeat ShuffleBag", () => {
    const counts = [0, 0, 0, 0];
    for (let i = 0; i < 200; i++) {
      const val = cryptoRandomInt(0, 3);
      expect(val).toBeGreaterThanOrEqual(0);
      expect(val).toBeLessThanOrEqual(3);
      counts[val] += 1;
    }
    counts.forEach((c) => expect(c).toBeGreaterThan(15));

    const bag = new ShuffleBag(["a", "b", "c", "d", "e"]);
    let prev: string | null = null;
    for (let cycle = 0; cycle < 4; cycle++) {
      const round: string[] = [];
      for (let i = 0; i < 5; i++) {
        const picked = bag.next();
        expect(picked).not.toBe(prev);
        prev = picked;
        round.push(picked);
      }
      expect(new Set(round).size).toBe(5);
    }
  });

  it("computes genuine Reaction Time, Color Blind, and Spin Wheel scores", () => {
    const react = evaluateReactionScore([180, 200, 210, 195, 215], 1);
    expect(react.primaryScore).toBe(200);
    expect(react.tier.id).toBe("lightning");
    expect(react.percentileEstimate).toBeGreaterThan(75);
    expect(react.breakdown.find((b) => b.label === "False Starts Discarded")?.value).toBe("1");

    const colorFull = evaluateColorBlindScore([
      { axis: "control", expected: "42", userAnswer: "42" },
      { axis: "protan", expected: "29", userAnswer: "29" },
      { axis: "deutan", expected: "74", userAnswer: "74" },
      { axis: "tritan", expected: "15", userAnswer: "15" },
    ]);
    expect(colorFull.primaryScore).toBe(100);
    expect(colorFull.tier.id).toBe("trichromat-clear");

    const colorPartial = evaluateColorBlindScore([
      { axis: "control", expected: "42", userAnswer: "42" },
      { axis: "protan", expected: "29", userAnswer: "None" },
      { axis: "deutan", expected: "5", userAnswer: "05" },
      { axis: "tritan", expected: "15", userAnswer: "21" },
    ]);
    expect(colorPartial.primaryScore).toBe(50);
    expect(colorPartial.axisStats.control.passed).toBe(1);
    expect(colorPartial.axisStats.protan.passed).toBe(0);
    expect(colorPartial.axisStats.deutan.passed).toBe(1);
    expect(colorPartial.axisStats.tritan.passed).toBe(0);

    const wheel = evaluateWheelSession(4, 3, 95, 6);
    expect(wheel.primaryScore).toBe(95);
    expect(wheel.tier.id).toBe("wheel-jackpot");
    expect(wheel.breakdown[0].value).toContain("16.7%");
  });

  it("runs SurpriseEngine safely with silent-by-default sound, non-repeating messages, and daily determinism", () => {
    expect(getSoundEnabled()).toBe(false);

    const cfg = GAMES_CONFIG["reaction-time-test"];
    const d1 = getDailyChallenge("reaction-time-test", new Date(2026, 10, 29, 9, 0, 0));
    const d2 = getDailyChallenge("reaction-time-test", new Date(2026, 10, 29, 21, 30, 0));
    expect(d1.dateKey).toBe("2026-11-29");
    expect(d1.challenge).toBe(d2.challenge);
    expect(getLocalDateKey(new Date("2026-11-29T12:00:00"))).toBe("2026-11-29");
    expect(pickSeededItem(["x", "y", "z"], "fixed-key")).toBe(
      pickSeededItem(["x", "y", "z"], "fixed-key")
    );

    const tier = cfg.scoreTiers[0];
    const m1 = drawNonRepeatingResultMessage("reaction-time-test", tier);
    const m2 = drawNonRepeatingResultMessage("reaction-time-test", tier);
    expect(tier.messages).toContain(m1);
    expect(tier.messages).toContain(m2);

    const nightCheck = checkContextualEasterEggs(new Date("2026-11-29T02:30:00"));
    expect(nightCheck.badgeIds).toContain("night-owl");
  });

  it("computes genuine Vision scores (Eye Sharpness, Astigmatism, Blind Spot)", () => {
    const sharpness = evaluateEyeSharpnessScore(
      [
        { snellen: "6/60", correct: true, weight: 1 },
        { snellen: "6/12", correct: true, weight: 2 },
        { snellen: "6/6", correct: false, weight: 2 },
      ],
      "left"
    );
    expect(sharpness.primaryScore).toBe(60);
    expect(sharpness.displayValue).toContain("6/12");
    expect(sharpness.breakdown.find((b) => b.label === "Eye Tested")?.value).toBe("Left Eye");

    const astig = evaluateAstigmatismScore("uniform", "slight", "12-6");
    expect(astig.primaryScore).toBe(83);
    expect(astig.breakdown.find((b) => b.label === "Clock Axis Noted")?.value).toBe("12-6");

    const blind = evaluateBlindSpotScore(14.5, 16.0);
    expect(blind.primaryScore).toBe(100);
    const blindMiss = evaluateBlindSpotScore(null, 25);
    expect(blindMiss.primaryScore).toBeLessThan(60);
  });

  it("computes genuine Brain & Memory scores (Sequence, Number, Chimp, Stroop, Mental Math)", () => {
    const seq = evaluateSequenceMemoryScore(8, 25, 400);
    expect(seq.primaryScore).toBe(875);
    expect(seq.breakdown.find((b) => b.label === "Speed Bonus")?.value).toBe("+50 pts");

    const num = evaluateNumberMemoryScore(9);
    expect(num.primaryScore).toBe(9);
    expect(num.percentileEstimate).toBeGreaterThan(80);

    const chimp = evaluateChimpScore(11, 1);
    expect(chimp.primaryScore).toBe(11);
    expect(chimp.breakdown.find((b) => b.label === "Strikes Used")?.value).toBe("1 / 3");

    const stroop = evaluateStroopScore([
      { congruent: true, correct: true, reactionMs: 600 },
      { congruent: false, correct: true, reactionMs: 780 },
      { congruent: false, correct: false, reactionMs: 900 },
    ]);
    expect(stroop.primaryScore).toBe(67);
    expect(stroop.breakdown.find((b) => b.label === "Stroop Effect")?.value).toBe("+180 ms");

    const math = evaluateMentalMathScore(9, 10, 2200, 15);
    expect(math.primaryScore).toBe(63 + 20 + 15);
  });

  it("computes genuine Time Perception & Optical Illusion error scores", () => {
    const timeGood = evaluateTimePerceptionScore([9850, 10150, 10000]);
    expect(timeGood.primaryScore).toBe(99);
    expect(timeGood.breakdown.find((b) => b.label === "Clock Bias")?.value).toBe("Balanced Clock");

    const timeEarly = evaluateTimePerceptionScore([8200, 8800]);
    expect(timeEarly.primaryScore).toBe(85);
    expect(timeEarly.breakdown.find((b) => b.label === "Clock Bias")?.value).toBe("Runs Fast (Stops Early)");

    const illusion = evaluateIllusionScore([2.5, 5.5, 4.0]);
    expect(illusion.primaryScore).toBe(96);
    expect(illusion.breakdown.find((b) => b.label === "Tests Completed")?.value).toBe("3");
  });
});
