import { GameCards } from '@/components/sections/games/game-cards';
import { GamesHero } from '@/components/sections/games/games-hero';
import { MarketMatchSpotlight } from '@/components/sections/games/market-match-spotlight';
import { MoreGames } from '@/components/sections/games/more-games';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { GAMES } from '@/data/games';
import { gamesLd } from '@/lib/seo/json-ld';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Games',
  description: 'Play Ayo and Ludo online with friends, Danfo Run, Whot, Market Match, pattern puzzles and word games that teach Yoruba, Igbo and Hausa, free in ChatWazobia AI.',
  keywords: ['Ayo game', 'Oware', 'Whot card game', 'Danfo game', 'Lagos games', 'African games', 'match-3', 'kente puzzle'],
  card: {
    eyebrow: 'Games',
    heading: 'African games,\nfree in the app.',
    subheading: 'Ayo · Danfo Run · Whot · Pattern Puzzles · Market Match',
  },
  jsonLd: [gamesLd(GAMES)],
};

export default function GamesPage() {
  return (
    <>
      <GamesHero />
      <GameCards />
      <MoreGames />
      <MarketMatchSpotlight />
      <CtaSection />
    </>
  );
}
