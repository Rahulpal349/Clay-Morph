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
  WORD_PUZZLES,
  bestTicTacToeAiMove,
  checkTicTacToeWinner,
  chooseAdaptiveRpsMove,
  generateMathQuestion,
  generateProceduralTypingPrompt,
  move2048Board,
  pickSmartCasualAiMove,
  scrambleWord,
} from "../fun/games";
import { createShuffleBag, pickRandomIndexAvoiding } from "../fun/shuffle-bag";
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

  it("provides zero-repeat shuffle bags and adaptive game algorithms", () => {
    for (let run = 0; run < 15; run++) {
      const bag = createShuffleBag(10, 3);
      expect(bag).toHaveLength(10);
      expect(new Set(bag).size).toBe(10);
      expect(bag[0]).not.toBe(3);
      expect(pickRandomIndexAvoiding(5, 2)).not.toBe(2);
    }

    expect(WORD_PUZZLES.length).toBeGreaterThanOrEqual(45);
    expect(scrambleWord("PLANET")).not.toBe("PLANET");

    const q1 = generateMathQuestion("medium", 5);
    const q2 = generateMathQuestion("medium", 5, q1.prompt);
    expect(q2.prompt).not.toBe(q1.prompt);
    expect(Number.isInteger(q1.answer)).toBe(true);

    // Repeating "rock" lets the adaptive Markov AI detect the pattern frequently
    const rockSpam = Array.from({ length: 12 }, () => "rock" as const);
    let counters = 0;
    for (let i = 0; i < 40; i++) {
      if (chooseAdaptiveRpsMove(rockSpam) === "paper") counters++;
    }
    expect(counters).toBeGreaterThan(20);

    // Empty board AI varies across corners/center instead of always index 0
    const emptyPick = bestTicTacToeAiMove(Array(9).fill(null));
    expect([0, 2, 4, 6, 8]).toContain(emptyPick);

    const casualPick = pickSmartCasualAiMove(Array(9).fill(null));
    expect(casualPick).toBeGreaterThanOrEqual(0);
    expect(casualPick).toBeLessThan(9);

    expect(generateProceduralTypingPrompt().split(" ").length).toBeGreaterThan(8);
  });
});
