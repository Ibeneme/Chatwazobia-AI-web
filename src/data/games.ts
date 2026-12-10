export type GameId = 'ayo' | 'danfo-rush' | 'whot' | 'pattern-puzzles' | 'market-match';

export interface Game {
  id: GameId;
  title: string;
  text: string;
}

/** The games in the app, in the order shown on the Games page. */
export const GAMES: Game[] = [
  {
    id: 'ayo',
    title: 'Ayo',
    text: 'The classic seed game with a Lagos twist. Play the computer or pair up with a friend online.',
  },
  {
    id: 'danfo-rush',
    title: 'Danfo Rush',
    text: 'Drive a yellow danfo through Lagos traffic. Dodge okadas, kekes and potholes, collect naira, and listen out for the conductor calling the stops.',
  },
  {
    id: 'whot',
    title: 'Whot',
    text: 'The card game everyone knows. Match the shape or number, shout “Pick two!”, “General market!” and “Last card!”, then “Check up!” to win.',
  },
  {
    id: 'pattern-puzzles',
    title: 'Pattern Puzzles',
    text: 'Slide tiles to rebuild kente, adire and bogolan patterns. Each win shows a proverb.',
  },
  {
    id: 'market-match',
    title: 'Market Match',
    text: 'Match cowries, leaves, chalk and kola nuts. Endless levels, line-clearing combos.',
  },
];
