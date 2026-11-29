import { describe, expect, it } from "vitest";
import {
  analyzeNameMeaning,
  calculateCompatibility,
  generateLuckyNumbers,
  rateNameScore,
} from "../fun/personality";
import {
  calculateLifeInNumbers,
  calculatePlanetaryAges,
  getBirthdayFunFacts,
} from "../fun/date-fun";
import {
  bestTicTacToeAiMove,
  checkTicTacToeWinner,
  move2048Board,
} from "../fun/games";
import {
  generateColorPalette,
  generateSecretSantaPairs,
  splitIntoRandomTeams,
} from "../fun/pickers-creative";
import {
  binaryToText,
  morseToText,
  renderAsciiBanner,
  textToBinary,
  textToMorse,
  toPigLatin,
  translateToEmoji,
} from "../fun/mini-tools";

describe("Fun Apps & Game Engines", () => {
  it("computes consistent name profiles, ratings, and compatibility", () => {
    const profile = analyzeNameMeaning("Rahul");
    expect(profile.rulingNumber).toBeGreaterThanOrEqual(1);
    expect(profile.rulingNumber).toBeLessThanOrEqual(9);

    const score = rateNameScore("ClayTools");
    expect(score.score).toBeGreaterThanOrEqual(0);
    expect(score.score).toBeLessThanOrEqual(100);

    const compat = calculateCompatibility("Alice", "Bob", "names");
    const compatRev = calculateCompatibility("Bob", "Alice", "names");
    expect(compat.score).toBe(compatRev.score);

    const lucky = generateLuckyNumbers("test", 5, 50);
    expect(lucky).toHaveLength(5);
    expect(new Set(lucky).size).toBe(5);
  });

  it("computes planetary ages, life metrics, and weekday facts accurately", () => {
    const res = calculatePlanetaryAges("2000-01-01", new Date("2026-01-01T00:00:00Z"));
    expect(res.ok).toBe(true);
    if (res.ok) {
      const mercury = res.planets.find((p) => p.planet === "Mercury")!;
      const earth = res.planets.find((p) => p.planet === "Earth")!;
      expect(earth.ageYears).toBeCloseTo(26, 1);
      expect(mercury.ageYears).toBeGreaterThan(100);
    }

    const life = calculateLifeInNumbers("2000-01-01", new Date("2026-01-01T00:00:00Z"));
    expect(life.ok).toBe(true);
    if (life.ok) {
      expect(life.heartbeats).toBeGreaterThan(life.breaths);
    }

    const facts = getBirthdayFunFacts("2000-01-01");
    expect(facts.ok).toBe(true);
    if (facts.ok) {
      expect(facts.weekday).toBe("Saturday");
      expect(facts.isLeapYearBorn).toBe(true);
    }
  });

  it("slides and merges 2048 rows cleanly and plays Tic Tac Toe AI", () => {
    const board = [
      2, 2, 4, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
      0, 0, 0, 0,
    ];
    const moved = move2048Board(board, "left");
    expect(moved.moved).toBe(true);
    expect(moved.next.slice(0, 4)).toEqual([4, 4, 0, 0]);
    expect(moved.scoreGained).toBe(4);

    // AI blocks immediate X win at index 2
    const ttt: Array<"X" | "O" | null> = [
      "X", "X", null,
      null, "O", null,
      null, null, null,
    ];
    expect(bestTicTacToeAiMove(ttt)).toBe(2);
    expect(
      checkTicTacToeWinner(["O", "O", "O", "X", "X", null, null, null, null]).winner
    ).toBe("O");
  });

  it("creates valid Secret Santa derangements and team splits", () => {
    const santa = generateSecretSantaPairs(["Rahul", "Asha", "Kiran", "Dev"]);
    expect(santa.ok).toBe(true);
    if (santa.ok) {
      expect(santa.pairs).toHaveLength(4);
      santa.pairs.forEach((p) => expect(p.giver).not.toBe(p.receiver));
      expect(new Set(santa.pairs.map((p) => p.receiver)).size).toBe(4);
    }

    const teams = splitIntoRandomTeams(["A", "B", "C", "D", "E"], 2);
    expect(teams.ok).toBe(true);
    if (teams.ok) {
      expect(teams.teams).toHaveLength(2);
      expect(teams.teams[0].length + teams.teams[1].length).toBe(5);
    }

    expect(generateColorPalette(250)).toHaveLength(5);
  });

  it("round-trips Morse, Binary, Pig Latin, Emoji, and ASCII banners", () => {
    const morse = textToMorse("SOS HELP");
    expect(morse).toBe("... --- ... / .... . .-.. .--.");
    expect(morseToText(morse)).toBe("SOS HELP");

    const bin = textToBinary("Hi");
    const decoded = binaryToText(bin);
    expect(decoded.ok).toBe(true);
    if (decoded.ok) expect(decoded.text).toBe("Hi");

    expect(toPigLatin("Hello world")).toBe("Ellohay orldway");
    expect(translateToEmoji("I love pizza", "replace")).toBe("I ❤️ 🍕");
    expect(renderAsciiBanner("HI")).toContain("█");
  });
});
