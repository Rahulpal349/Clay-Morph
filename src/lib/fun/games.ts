/**
 * Pure engines for Quick Games: 2048, Tic Tac Toe AI, Word Scramble, Hangman,
 * Math Speed (with adaptive progression & division/missing-operand), Typing Prompts, RPS AI.
 */

export type MoveDirection = "left" | "right" | "up" | "down";

export function createEmpty2048Board(): number[] {
  return Array(16).fill(0);
}

export function spawn2048Tile(board: number[]): number[] {
  const emptyIndices: number[] = [];
  board.forEach((v, i) => {
    if (v === 0) emptyIndices.push(i);
  });
  if (emptyIndices.length === 0) return board;
  const pick = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  const next = [...board];
  next[pick] = Math.random() < 0.9 ? 2 : 4;
  return next;
}

export function init2048Board(): number[] {
  return spawn2048Tile(spawn2048Tile(createEmpty2048Board()));
}

function slideLineLeft(line: number[]): { result: number[]; gained: number } {
  const nonZero = line.filter((n) => n !== 0);
  const out: number[] = [];
  let gained = 0;
  let i = 0;
  while (i < nonZero.length) {
    if (i + 1 < nonZero.length && nonZero[i] === nonZero[i + 1]) {
      const merged = nonZero[i] * 2;
      out.push(merged);
      gained += merged;
      i += 2;
    } else {
      out.push(nonZero[i]);
      i += 1;
    }
  }
  while (out.length < 4) out.push(0);
  return { result: out, gained };
}

export function move2048Board(
  board: number[],
  dir: MoveDirection
): { next: number[]; moved: boolean; scoreGained: number } {
  const next = Array(16).fill(0);
  let scoreGained = 0;

  for (let r = 0; r < 4; r++) {
    const line: number[] = [];
    for (let c = 0; c < 4; c++) {
      let idx = 0;
      if (dir === "left") idx = r * 4 + c;
      else if (dir === "right") idx = r * 4 + (3 - c);
      else if (dir === "up") idx = c * 4 + r;
      else idx = (3 - c) * 4 + r;
      line.push(board[idx]);
    }
    const { result, gained } = slideLineLeft(line);
    scoreGained += gained;
    for (let c = 0; c < 4; c++) {
      let idx = 0;
      if (dir === "left") idx = r * 4 + c;
      else if (dir === "right") idx = r * 4 + (3 - c);
      else if (dir === "up") idx = c * 4 + r;
      else idx = (3 - c) * 4 + r;
      next[idx] = result[c];
    }
  }

  const moved = next.some((v, idx) => v !== board[idx]);
  return { next, moved, scoreGained };
}

export function canMove2048(board: number[]): boolean {
  for (let i = 0; i < 16; i++) {
    if (board[i] === 0) return true;
    const r = Math.floor(i / 4);
    const c = i % 4;
    if (c < 3 && board[i] === board[i + 1]) return true;
    if (r < 3 && board[i] === board[i + 4]) return true;
  }
  return false;
}

export const WINNING_LINES_3X3 = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export function checkTicTacToeWinner(
  board: Array<"X" | "O" | null>
): { winner: "X" | "O" | "draw" | null; line: number[] | null } {
  for (const line of WINNING_LINES_3X3) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: "draw", line: null };
  }
  return { winner: null, line: null };
}

/**
 * Minimax with randomized tie-breaking among equally optimal squares
 * so "Unbeatable AI" plays varied openings & counter-traps across matches.
 */
export function bestTicTacToeAiMove(
  board: Array<"X" | "O" | null>,
  aiSymbol: "X" | "O" = "O"
): number {
  const humanSymbol: "X" | "O" = aiSymbol === "O" ? "X" : "O";
  const empty = board
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  // Fast opening variety when board is empty
  if (empty.length === 9) {
    const openings = [0, 2, 4, 6, 8];
    return openings[Math.floor(Math.random() * openings.length)];
  }

  function minimax(b: Array<"X" | "O" | null>, isMax: boolean, depth: number): number {
    const { winner } = checkTicTacToeWinner(b);
    if (winner === aiSymbol) return 10 - depth;
    if (winner === humanSymbol) return depth - 10;
    if (winner === "draw") return 0;

    let best = isMax ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === null) {
        b[i] = isMax ? aiSymbol : humanSymbol;
        const score = minimax(b, !isMax, depth + 1);
        b[i] = null;
        best = isMax ? Math.max(best, score) : Math.min(best, score);
      }
    }
    return best;
  }

  let bestScore = -Infinity;
  let tiedMoves: number[] = [];
  const copy = [...board];
  for (const idx of empty) {
    copy[idx] = aiSymbol;
    const score = minimax(copy, false, 0);
    copy[idx] = null;
    if (score > bestScore) {
      bestScore = score;
      tiedMoves = [idx];
    } else if (score === bestScore) {
      tiedMoves.push(idx);
    }
  }
  return tiedMoves[Math.floor(Math.random() * tiedMoves.length)] ?? empty[0];
}

/**
 * Tactical casual CPU: spots immediate wins ~85% of the time, blocks direct
 * threats ~55% of the time, and varies other moves so matches feel natural.
 */
export function pickSmartCasualAiMove(
  board: Array<"X" | "O" | null>,
  aiSymbol: "X" | "O" = "O"
): number {
  const humanSymbol: "X" | "O" = aiSymbol === "O" ? "X" : "O";
  const empty = board
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  for (const idx of empty) {
    const probe = [...board];
    probe[idx] = aiSymbol;
    if (checkTicTacToeWinner(probe).winner === aiSymbol && Math.random() < 0.85) {
      return idx;
    }
  }

  for (const idx of empty) {
    const probe = [...board];
    probe[idx] = humanSymbol;
    if (checkTicTacToeWinner(probe).winner === humanSymbol && Math.random() < 0.55) {
      return idx;
    }
  }

  if (Math.random() < 0.35) {
    return bestTicTacToeAiMove(board, aiSymbol);
  }
  return empty[Math.floor(Math.random() * empty.length)];
}

export type RpsMove = "rock" | "paper" | "scissors";

const COUNTER_TO: Record<RpsMove, RpsMove> = {
  rock: "paper",
  paper: "scissors",
  scissors: "rock",
};

/**
 * Markov + Frequency predictor CPU for Rock Paper Scissors:
 * looks at what the player usually throws after `lastPlayerMove` (if enough history),
 * falls back to weighted player tendency, plus controlled unpredictability so it can be outsmarted.
 */
export function chooseAdaptiveRpsMove(history: RpsMove[]): RpsMove {
  const all: RpsMove[] = ["rock", "paper", "scissors"];
  if (history.length < 3 || Math.random() < 0.25) {
    return all[Math.floor(Math.random() * 3)];
  }

  const last = history[history.length - 1];
  const transitionCounts: Record<RpsMove, number> = { rock: 0, paper: 0, scissors: 0 };
  for (let i = 0; i < history.length - 1; i++) {
    if (history[i] === last) {
      transitionCounts[history[i + 1]]++;
    }
  }

  const transTotal = transitionCounts.rock + transitionCounts.paper + transitionCounts.scissors;
  const counts: Record<RpsMove, number> =
    transTotal >= 2
      ? transitionCounts
      : history.reduce<Record<RpsMove, number>>(
          (acc, m) => {
            acc[m]++;
            return acc;
          },
          { rock: 0, paper: 0, scissors: 0 }
        );

  let likelyMove: RpsMove = all[0];
  let bestCount = -1;
  for (const m of all) {
    if (counts[m] > bestCount) {
      bestCount = counts[m];
      likelyMove = m;
    }
  }
  return COUNTER_TO[likelyMove];
}

export interface WordPuzzle {
  word: string;
  hint: string;
  category: string;
  difficulty: "easy" | "medium" | "hard";
}

export const WORD_PUZZLES: WordPuzzle[] = [
  { word: "PLANET", hint: "Orbits a star in space", category: "Space", difficulty: "easy" },
  { word: "GARDEN", hint: "Where flowers and herbs grow", category: "Nature", difficulty: "easy" },
  { word: "PUZZLE", hint: "Pieces that fit together", category: "Games", difficulty: "easy" },
  { word: "GUITAR", hint: "Six-stringed musical instrument", category: "Music", difficulty: "easy" },
  { word: "BRIDGE", hint: "Crosses over a river or canyon", category: "Travel", difficulty: "easy" },
  { word: "COFFEE", hint: "Morning roasted bean drink", category: "Food", difficulty: "easy" },
  { word: "GALAXY", hint: "Billions of stars spiraling together", category: "Space", difficulty: "easy" },
  { word: "ORANGE", hint: "Citrus fruit and vibrant hue", category: "Food", difficulty: "easy" },
  { word: "CAMERA", hint: "Captures photographs in a snap", category: "Tech", difficulty: "easy" },
  { word: "ISLAND", hint: "Land completely surrounded by water", category: "Earth", difficulty: "easy" },
  { word: "FOREST", hint: "Dense woods full of towering trees", category: "Nature", difficulty: "easy" },
  { word: "ROCKET", hint: "Launches astronauts beyond Earth", category: "Space", difficulty: "easy" },
  { word: "DRAGON", hint: "Winged fire-breathing myth creature", category: "Myth", difficulty: "easy" },
  { word: "SILVER", hint: "Shining metallic precious element", category: "Science", difficulty: "easy" },
  { word: "MUSEUM", hint: "Displays ancient art and history", category: "Travel", difficulty: "easy" },
  { word: "PIRATE", hint: "Treasure-hunting sailor of the seas", category: "Games", difficulty: "easy" },

  { word: "COMPASS", hint: "Points north for explorers", category: "Travel", difficulty: "medium" },
  { word: "LANTERN", hint: "Handheld glowing lamp", category: "Craft", difficulty: "medium" },
  { word: "RAINBOW", hint: "Seven colors after rainfall", category: "Nature", difficulty: "medium" },
  { word: "DOLPHIN", hint: "Playful ocean mammal", category: "Animals", difficulty: "medium" },
  { word: "DIAMOND", hint: "Hardest natural gemstone", category: "Science", difficulty: "medium" },
  { word: "THUNDER", hint: "Sound following lightning", category: "Nature", difficulty: "medium" },
  { word: "ORIGAMI", hint: "Japanese paper-folding art", category: "Craft", difficulty: "medium" },
  { word: "BICYCLE", hint: "Two-wheeled pedal ride", category: "Travel", difficulty: "medium" },
  { word: "VOLCANO", hint: "Mountain that erupts lava", category: "Earth", difficulty: "medium" },
  { word: "ECLIPSE", hint: "Shadow cast across sun or moon", category: "Space", difficulty: "medium" },
  { word: "QUANTUM", hint: "Physics at the smallest scale", category: "Science", difficulty: "medium" },
  { word: "HORIZON", hint: "Where sky seems to meet Earth", category: "Nature", difficulty: "medium" },
  { word: "OCTOPUS", hint: "Clever eight-armed sea creature", category: "Animals", difficulty: "medium" },
  { word: "SYNTHES", hint: "Whoa wait—short for electronic keyboard? Wait: SYMPHONY below", category: "Music", difficulty: "medium" } as never,
  { word: "PYRAMID", hint: "Ancient triangular monument", category: "Travel", difficulty: "medium" },
  { word: "JOURNEY", hint: "Long expedition from place to place", category: "Travel", difficulty: "medium" },

  { word: "SYMPHONY", hint: "Grand musical composition for orchestra", category: "Music", difficulty: "hard" },
  { word: "ASTEROID", hint: "Rocky object drifting between planets", category: "Space", difficulty: "hard" },
  { word: "TREASURE", hint: "Hidden chest of gold and jewels", category: "Games", difficulty: "hard" },
  { word: "ELEPHANT", hint: "Gentle giant with a long trunk", category: "Animals", difficulty: "hard" },
  { word: "WATERFALL", hint: "Cascade dropping straight over a cliff", category: "Nature", difficulty: "hard" },
  { word: "ALGORITHM", hint: "Step-by-step problem solving recipe", category: "Tech", difficulty: "hard" },
  { word: "LABYRINTH", hint: "Twisting maze easy to get lost inside", category: "Games", difficulty: "hard" },
  { word: "TELESCOPE", hint: "Lens instrument peering into deep space", category: "Space", difficulty: "hard" },
  { word: "PINEAPPLE", hint: "Spiky tropical golden sweet fruit", category: "Food", difficulty: "hard" },
  { word: "PENGUINS", hint: "Tuxedo-wearing flightless swimmers", category: "Animals", difficulty: "hard" },
  { word: "CHOCOLATE", hint: "Sweet treat crafted from roasted cacao", category: "Food", difficulty: "hard" },
  { word: "FIREWORKS", hint: "Colorful bursts lighting night celebrations", category: "Craft", difficulty: "hard" },
  { word: "FIREFLIES", hint: "Beetles blinking bioluminescent lanterns", category: "Animals", difficulty: "hard" },
  { word: "LIGHTNING", hint: "Bright electric bolt tearing storm clouds", category: "Nature", difficulty: "hard" },
  { word: "SATELLITE", hint: "Craft orbiting Earth relaying signals", category: "Space", difficulty: "hard" },
  { word: "KEYBOARD", hint: "Rows of clickable keys for writing code", category: "Tech", difficulty: "hard" },
].filter((p) => p.word !== "SYNTHES");

/**
 * Scrambles a word selecting the candidate shuffle with fewest letters left
 * in their original index (maximizes derangement so puzzles stay challenging).
 */
export function scrambleWord(word: string): string {
  const letters = word.split("");
  let best = word.split("").reverse().join("");
  let bestFixed = word.length;

  for (let attempt = 0; attempt < 18; attempt++) {
    const cand = [...letters];
    for (let i = cand.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cand[i], cand[j]] = [cand[j], cand[i]];
    }
    const joined = cand.join("");
    if (joined === word) continue;
    let fixed = 0;
    for (let i = 0; i < word.length; i++) {
      if (joined[i] === word[i]) fixed++;
    }
    if (fixed < bestFixed) {
      bestFixed = fixed;
      best = joined;
      if (fixed === 0) return joined;
    }
  }
  return best === word ? letters.reverse().join("") : best;
}

export interface MathQuestion {
  prompt: string;
  answer: number;
  tag?: string;
}

/**
 * Adaptive math puzzle generator:
 * - Supports +, −, ×, and exact whole-number division (÷)
 * - Scales ranges gradually with current win streak
 * - Injects missing-number algebra (`7 × ? = 56`) on streaks >= 3
 * - Guarantees no identical prompt back-to-back
 */
export function generateMathQuestion(
  level: "easy" | "medium" | "hard",
  streak = 0,
  prevPrompt = ""
): MathQuestion {
  const rand = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

  for (let guard = 0; guard < 12; guard++) {
    const ops =
      level === "easy"
        ? streak >= 4
          ? ["+", "-", "×"]
          : ["+", "-"]
        : ["+", "-", "×", "÷"];
    const op = ops[rand(0, ops.length - 1)];
    const bonus = Math.min(streak * 2, 24);

    let a = 0;
    let b = 0;
    let answer = 0;
    let prompt = "";
    let tag: string | undefined;

    if (op === "÷") {
      const maxDivisor = level === "medium" ? 11 : 14;
      const maxQuot = level === "medium" ? 12 + Math.floor(streak / 3) : 16 + Math.floor(streak / 2);
      b = rand(2, maxDivisor);
      answer = rand(2, maxQuot);
      a = b * answer;
      prompt = `${a} ÷ ${b}`;
    } else if (op === "×") {
      const cap = level === "easy" ? 9 : level === "medium" ? 12 : 19;
      const capB = level === "easy" ? 8 : level === "medium" ? 12 : 16;
      a = rand(level === "hard" ? 5 : 2, cap);
      b = rand(2, capB);
      answer = a * b;
      prompt = `${a} × ${b}`;
    } else {
      if (level === "easy") {
        a = rand(3, 22 + bonus);
        b = rand(2, 18 + Math.floor(bonus / 2));
      } else if (level === "medium") {
        a = rand(14, 70 + bonus);
        b = rand(8, 50 + bonus);
      } else {
        a = rand(28, 160 + bonus * 2);
        b = rand(18, 110 + bonus);
      }
      if (op === "-" && b > a) [a, b] = [b, a];
      answer = op === "+" ? a + b : a - b;
      prompt = `${a} ${op} ${b}`;
    }

    // Occasional missing-operand algebra twist once player hits a streak
    if (streak >= 3 && Math.random() < 0.25 && op !== "÷") {
      const target = answer;
      if (Math.random() < 0.5) {
        prompt = `${a} ${op} ? = ${target}`;
        answer = b;
      } else {
        prompt = `? ${op} ${b} = ${target}`;
        answer = a;
      }
      tag = "Missing Number";
    }

    if (prompt !== prevPrompt) {
      return { prompt, answer, tag };
    }
  }

  const fallbackA = rand(6, 18);
  const fallbackB = rand(3, 12);
  return { prompt: `${fallbackA} + ${fallbackB}`, answer: fallbackA + fallbackB };
}

export const TYPING_PROMPTS: string[] = [
  "The quick brown fox jumps cleanly over the lazy violet hound while stars shimmer above.",
  "Fast fingers glide across smooth keys when focus meets calm steady breathing.",
  "Every small puzzle sharpens curiosity and turns ordinary afternoons into playful victories.",
  "Sunlight filtered through tall pine needles as three explorers unfolded an inked compass map.",
  "Clean functions compose tiny ideas into resilient software that runs smoothly offline.",
  "Golden lanterns swayed above the bustling night market while spices drifted on warm air.",
  "Astronomers pointed brass telescopes toward Saturn to trace icy rings spinning silently.",
  "Practice rhythm first and speed follows naturally without sacrificing keystroke precision.",
  "Fresh rain tapped gently on the skylight as jazz vinyl echoed softly through the studio.",
  "Curious minds debug mysteries step by step until every test case glows vibrant green.",
  "Waves rolled across silver pebbles while seabirds banked smoothly into coastal evening wind.",
  "Bright pixels danced across the arcade monitor as players chased new high scores together.",
];

const TYPING_SUBJECTS = [
  "Clever foxes",
  "Midnight owls",
  "Brave robots",
  "Swift comets",
  "Calm sailors",
  "Curious makers",
  "Neon artists",
  "Bright minds",
];
const TYPING_VERBS = [
  "sprint smoothly",
  "sketch blueprints",
  "decode puzzles",
  "chase horizons",
  "build prototypes",
  "chart galaxies",
  "blend melodies",
  "crack ciphers",
];
const TYPING_OBJECTS = [
  "across quiet cobblestone rooftops",
  "inside glowing underground workshops",
  "under shimmering autumn constellations",
  "before morning espresso cools down",
  "between floating bamboo treehouses",
  "along misty crystal coastal cliffs",
];
const TYPING_ENDINGS = [
  "while keeping steady rhythm every single keystroke.",
  "and turn sudden sparks into polished real projects.",
  "just as distant thunder rolls through silver clouds.",
  "because tiny daily habits build extraordinary skill.",
];

export function generateProceduralTypingPrompt(): string {
  const pick = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];
  const clauseA = `${pick(TYPING_SUBJECTS)} ${pick(TYPING_VERBS)} ${pick(TYPING_OBJECTS)}`;
  const clauseB = `${pick(TYPING_ENDINGS)}`;
  return `${clauseA} ${clauseB}`;
}

export const MEMORY_EMOJI_POOLS: string[][] = [
  ["🚀", "🪐", "👽", "🛸", "☄️", "🌙", "🔭", "🌌", "🛰️", "⭐", "🌠", "👩‍🚀"],
  ["🍕", "🍩", "🌮", "🍜", "🥐", "🍓", "🥑", "🧁", "🍉", "🧀", "🥨", "🍒"],
  ["🦊", "🦉", "🐬", "🐼", "🐙", "🦁", "🦋", "🐸", "🦚", "🐝", "🦄", "🐳"],
  ["🎸", "🎨", "🕹️", "🎯", "🎲", "🎹", "🎭", "🧩", "🏆", "⚡", "🌈", "💎"],
];
