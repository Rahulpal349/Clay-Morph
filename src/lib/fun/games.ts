/**
 * Pure engines for Quick Games: 2048, Tic Tac Toe AI, Word Scramble, Hangman, Math Speed.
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

export function bestTicTacToeAiMove(board: Array<"X" | "O" | null>): number {
  const empty = board
    .map((v, i) => (v === null ? i : -1))
    .filter((i) => i !== -1);
  if (empty.length === 0) return -1;

  function minimax(b: Array<"X" | "O" | null>, isMax: boolean, depth: number): number {
    const { winner } = checkTicTacToeWinner(b);
    if (winner === "O") return 10 - depth;
    if (winner === "X") return depth - 10;
    if (winner === "draw") return 0;

    let best = isMax ? -Infinity : Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === null) {
        b[i] = isMax ? "O" : "X";
        const score = minimax(b, !isMax, depth + 1);
        b[i] = null;
        best = isMax ? Math.max(best, score) : Math.min(best, score);
      }
    }
    return best;
  }

  let bestScore = -Infinity;
  let move = empty[0];
  const copy = [...board];
  for (const idx of empty) {
    copy[idx] = "O";
    const score = minimax(copy, false, 0);
    copy[idx] = null;
    if (score > bestScore) {
      bestScore = score;
      move = idx;
    }
  }
  return move;
}

export interface WordPuzzle {
  word: string;
  hint: string;
  category: string;
}

export const WORD_PUZZLES: WordPuzzle[] = [
  { word: "PLANET", hint: "Orbits a star in space", category: "Space" },
  { word: "GARDEN", hint: "Where flowers and herbs grow", category: "Nature" },
  { word: "PUZZLE", hint: "Pieces that fit together", category: "Games" },
  { word: "GUITAR", hint: "Six-stringed musical instrument", category: "Music" },
  { word: "BRIDGE", hint: "Crosses over a river or canyon", category: "Travel" },
  { word: "COMPASS", hint: "Points north for explorers", category: "Tools" },
  { word: "LANTERN", hint: "Handheld glowing lamp", category: "Light" },
  { word: "RAINBOW", hint: "Seven colors after rainfall", category: "Weather" },
  { word: "GALAXY", hint: "Billions of stars spiraling together", category: "Space" },
  { word: "COFFEE", hint: "Morning roasted bean drink", category: "Food" },
  { word: "DOLPHIN", hint: "Playful ocean mammal", category: "Animals" },
  { word: "DIAMOND", hint: "Hardest natural gemstone", category: "Science" },
  { word: "THUNDER", hint: "Sound following lightning", category: "Weather" },
  { word: "ORIGAMI", hint: "Japanese paper-folding art", category: "Craft" },
  { word: "BICYCLE", hint: "Two-wheeled pedal ride", category: "Transport" },
  { word: "VOLCANO", hint: "Mountain that erupts lava", category: "Earth" },
];

export function scrambleWord(word: string): string {
  const letters = word.split("");
  for (let attempt = 0; attempt < 10; attempt++) {
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    if (letters.join("") !== word) return letters.join("");
  }
  return letters.reverse().join("");
}

export function generateMathQuestion(level: "easy" | "medium" | "hard") {
  const rand = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min;
  const ops = level === "easy" ? ["+", "-"] : ["+", "-", "×"];
  const op = ops[rand(0, ops.length - 1)];

  let a = 0;
  let b = 0;
  if (level === "easy") {
    a = rand(2, 20);
    b = rand(1, 20);
  } else if (level === "medium") {
    a = op === "×" ? rand(2, 12) : rand(12, 65);
    b = op === "×" ? rand(2, 12) : rand(8, 45);
  } else {
    a = op === "×" ? rand(6, 19) : rand(25, 140);
    b = op === "×" ? rand(4, 15) : rand(18, 95);
  }

  if (op === "-" && b > a) [a, b] = [b, a];
  const answer = op === "+" ? a + b : op === "-" ? a - b : a * b;

  return { prompt: `${a} ${op} ${b}`, answer };
}
