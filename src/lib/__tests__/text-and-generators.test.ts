import { describe, expect, it } from "vitest";
import {
  analyzeText,
  convertTextCase,
  generateLoremIpsum,
  removeDuplicateLines,
  reverseText,
  textToSlug,
} from "@/lib/calculators/text";
import {
  flipCoins,
  generatePassword,
  generateRandomNumbers,
  generateUuidV4List,
  parseHexColor,
  pickRandomNames,
  rollDice,
} from "@/lib/calculators/generators";

describe("Text & Generator Engines", () => {
  it("analyzes words, characters, sentences, and transforms cases/slugs/lines", () => {
    const stats = analyzeText("Hello world!\nSecond line.");
    expect(stats.words).toBe(4);
    expect(stats.lines).toBe(2);
    expect(stats.sentences).toBe(2);

    expect(convertTextCase("hello clay tools", "title")).toBe("Hello Clay Tools");
    expect(convertTextCase("hello clay tools", "camel")).toBe("helloClayTools");
    expect(convertTextCase("helloClayTools", "snake")).toBe("hello_clay_tools");

    expect(reverseText("hello 👋", "characters")).toBe("👋 olleh");
    expect(reverseText("one two", "words")).toBe("two one");

    const dedup = removeDuplicateLines("Apple\napple\nBanana\n\n", {
      caseSensitive: false,
      removeEmpty: true,
    });
    expect(dedup.cleaned).toBe("Apple\nBanana");
    expect(dedup.removedCount).toBe(3);

    expect(textToSlug("10 Café Tips (2026)!")).toBe("10-cafe-tips-2026");
    expect(generateLoremIpsum(5, "words", true).split(" ")).toHaveLength(5);
  });

  it("generates passwords, unbiased random numbers, names, dice, coins, colors, and UUIDs", () => {
    const pw = generatePassword({
      length: 20,
      uppercase: true,
      lowercase: true,
      numbers: true,
      symbols: true,
    });
    expect(pw.ok).toBe(true);
    if (pw.ok) {
      expect(pw.password).toHaveLength(20);
      expect(/[A-Z]/.test(pw.password)).toBe(true);
      expect(/[0-9]/.test(pw.password)).toBe(true);
    }

    const nums = generateRandomNumbers({ min: 1, max: 5, count: 5, unique: true, sort: true });
    expect(nums).toEqual({ ok: true, numbers: [1, 2, 3, 4, 5] });
    expect(generateRandomNumbers({ min: 1, max: 3, count: 5, unique: true }).ok).toBe(false);

    const pick = pickRandomNames("A\nB\nC", 2);
    expect(pick.ok).toBe(true);
    if (pick.ok) expect(pick.winners).toHaveLength(2);

    const dice = rollDice(3, 20);
    expect(dice.ok).toBe(true);
    if (dice.ok) {
      expect(dice.rolls).toHaveLength(3);
      expect(dice.total).toBeGreaterThanOrEqual(3);
      expect(dice.total).toBeLessThanOrEqual(60);
    }

    const coins = flipCoins(5);
    expect(coins.heads + coins.tails).toBe(5);

    const color = parseHexColor("#7C5CFC");
    expect(color.ok).toBe(true);
    if (color.ok) {
      expect(color.color.rgb).toEqual({ r: 124, g: 92, b: 252 });
    }

    const uuids = generateUuidV4List(3);
    expect(uuids).toHaveLength(3);
    expect(uuids[0]).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/
    );
  });
});
