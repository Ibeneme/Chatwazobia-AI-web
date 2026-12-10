import { useRef, useState } from 'react';

import { useLoop } from '@/lib/hooks/use-loop';

import {
  collapse,
  EMPTY_SET,
  findMatches,
  findMove,
  INITIAL_BOARD,
  makeToken,
  PER_TOKEN,
  randomType,
  START_MOVES,
  swapped,
  TARGET,
  type Token,
} from './engine';

export function useMatchGame(active: boolean) {
  const [board, setBoard] = useState<Token[]>(() => INITIAL_BOARD.map(makeToken));
  const boardRef = useRef(board);
  const scoreRef = useRef(0);
  const movesRef = useRef(START_MOVES);
  const seqRef = useRef(0);

  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [hint, setHint] = useState<{ id: number; from: number; to: number } | null>(null);
  const [matched, setMatched] = useState<ReadonlySet<number>>(EMPTY_SET);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(START_MOVES);
  const [level, setLevel] = useState(2);
  const [banner, setBanner] = useState<null | 'win' | 'lose'>(null);
  const [pop, setPop] = useState<{ id: number; text: string } | null>(null);

  useLoop(active, async (wait) => {
    await wait(900);
    let current = boardRef.current;
    const commit = (next: Token[]) => {
      current = next;
      boardRef.current = next;
      setBoard(next);
    };

    const move = findMove(current);
    if (!move) {
      commit(current.map(() => makeToken(randomType())));
      await wait(900);
      return;
    }

    // 1. Finger hint swipes from one token to its neighbour
    seqRef.current += 1;
    setHint({ id: seqRef.current, from: move[0], to: move[1] });
    setSelected(move);
    await wait(700);

    // 2. Swap
    commit(swapped(current, move[0], move[1]));
    setSelected(null);
    movesRef.current -= 1;
    setMoves(movesRef.current);
    await wait(420);
    setHint(null);

    // 3. Match + cascades
    let chain = 0;
    let hits = findMatches(current);
    while (hits.size > 0 && chain < 6) {
      chain += 1;
      const gained = hits.size * PER_TOKEN * chain;
      scoreRef.current += gained;
      setScore(scoreRef.current);
      setMatched(hits);
      seqRef.current += 1;
      setPop({
        id: seqRef.current,
        text: chain > 1 ? `+${gained.toLocaleString()} · ${chain}× combo` : `+${gained.toLocaleString()}`,
      });
      await wait(420);
      commit(collapse(current, hits));
      setMatched(EMPTY_SET);
      await wait(620);
      hits = findMatches(current);
    }

    // 4. End of level
    if (scoreRef.current >= TARGET || movesRef.current <= 0) {
      const won = scoreRef.current >= TARGET;
      await wait(300);
      setBanner(won ? 'win' : 'lose');
      await wait(2300);
      setBanner(null);
      if (won) setLevel((l) => (l >= 9 ? 2 : l + 1));
      scoreRef.current = 0;
      setScore(0);
      movesRef.current = START_MOVES;
      setMoves(START_MOVES);
      await wait(500);
    }
  });

  return { board, selected, hint, matched, score, moves, level, banner, pop };
}

export type MatchGame = ReturnType<typeof useMatchGame>;
