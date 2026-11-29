import { describe, expect, it } from "vitest";
import { GAMES_CONFIG } from "@/config/games.config";
import {
  ShuffleBag,
  cryptoRandomInt,
  getLocalDateKey,
  pickSeededItem,
} from "@/lib/engines/random";
import {
  evaluateColorBlindScore,
  evaluateReactionScore,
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
    expect(GAMES_CONFIG["color-blind-test"].isHealthRelated).toBe(true);
    expect(GAMES_CONFIG["color-blind-test"].disclaimer).toContain("not a medical diagnosis");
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
      { axis: "protan", expected: "29", userAnswer: "Unsure" },
      { axis: "deutan", expected: "74", userAnswer: "21" },
      { axis: "tritan", expected: "15", userAnswer: "15" },
    ]);
    expect(colorPartial.primaryScore).toBe(50);
    expect(colorPartial.axisStats.control.passed).toBe(1);
    expect(colorPartial.axisStats.protan.passed).toBe(0);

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
});
