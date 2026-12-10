/* Cowrie Match rules: an 8×8 match-3 board that can find moves, clear matches and refill itself. */

export type TokenType = 'cowrie' | 'chalk' | 'kola' | 'leaf';
export type Token = { id: number; type: TokenType };

export const COLS = 8;
export const ROWS = 8;
export const TARGET = 9030;
export const PER_TOKEN = 150;
export const START_MOVES = 25;
export const STAR_MARKS = [0.5, 0.75, 1];
const TOKEN_TYPES: TokenType[] = ['cowrie', 'chalk', 'kola', 'leaf'];
export const EMPTY_SET: ReadonlySet<number> = new Set();

const TOKEN_CODE: Record<string, TokenType> = {
  C: 'cowrie',
  W: 'chalk',
  K: 'kola',
  L: 'leaf',
};

/** The exact opening board from the app screenshot. */
export const INITIAL_BOARD: TokenType[] = [
  'CWKCKCLW',
  'LWKLCWLW',
  'KKCWCCKK',
  'LLKKLLWK',
  'CKCWKWLL',
  'KKLCWCKW',
  'WCKLLKWK',
  'WCWLWKWK',
].flatMap((row) => row.split('').map((ch) => TOKEN_CODE[ch] ?? 'cowrie'));

let tokenSeq = 0;
export const makeToken = (type: TokenType): Token => ({ id: ++tokenSeq, type });
export const randomType = (): TokenType => TOKEN_TYPES[Math.floor(Math.random() * TOKEN_TYPES.length)] ?? 'cowrie';

export function findMatches(board: Token[]): Set<number> {
  const hits = new Set<number>();
  const typeAt = (r: number, c: number) => board[r * COLS + c]?.type;

  for (let r = 0; r < ROWS; r += 1) {
    let run = 1;
    for (let c = 1; c <= COLS; c += 1) {
      if (c < COLS && typeAt(r, c) === typeAt(r, c - 1)) run += 1;
      else {
        if (run >= 3) for (let k = c - run; k < c; k += 1) hits.add(r * COLS + k);
        run = 1;
      }
    }
  }
  for (let c = 0; c < COLS; c += 1) {
    let run = 1;
    for (let r = 1; r <= ROWS; r += 1) {
      if (r < ROWS && typeAt(r, c) === typeAt(r - 1, c)) run += 1;
      else {
        if (run >= 3) for (let k = r - run; k < r; k += 1) hits.add(k * COLS + c);
        run = 1;
      }
    }
  }
  return hits;
}

export function swapped(board: Token[], a: number, b: number): Token[] {
  const next = board.slice();
  const ta = next[a];
  const tb = next[b];
  if (!ta || !tb) return next;
  next[a] = tb;
  next[b] = ta;
  return next;
}

export function findMove(board: Token[]): [number, number] | null {
  const moves: [number, number][] = [];
  for (let i = 0; i < board.length; i += 1) {
    if (i % COLS < COLS - 1) moves.push([i, i + 1]);
    if (i + COLS < board.length) moves.push([i, i + COLS]);
  }
  for (let i = moves.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [moves[i], moves[j]] = [moves[j]!, moves[i]!];
  }
  for (const [a, b] of moves) {
    if (findMatches(swapped(board, a, b)).size > 0) return [a, b];
  }
  return null;
}

/** Removes cleared tokens, drops the rest with gravity, refills from the top. */
export function collapse(board: Token[], cleared: ReadonlySet<number>): Token[] {
  const next: Token[] = new Array(board.length);
  for (let c = 0; c < COLS; c += 1) {
    const keep: Token[] = [];
    for (let r = ROWS - 1; r >= 0; r -= 1) {
      const t = board[r * COLS + c];
      if (t && !cleared.has(r * COLS + c)) keep.push(t);
    }
    for (let r = ROWS - 1, k = 0; r >= 0; r -= 1, k += 1) {
      next[r * COLS + c] = keep[k] ?? makeToken(randomType());
    }
  }
  return next;
}
