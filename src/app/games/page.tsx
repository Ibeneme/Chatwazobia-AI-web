import { PageHead } from '@/components/blocks/page-head';
import { GameCards } from '@/components/sections/games/game-cards';
import { MarketMatchSpotlight } from '@/components/sections/games/market-match-spotlight';
import { CtaSection } from '@/components/sections/shared/cta-section';
import { GAMES } from '@/data/games';
import { gamesLd } from '@/lib/seo/json-ld';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Games',
  description: 'Play Ayo online with friends, Danfo Rush, Whot, Market Match and endless African pattern puzzles, free in ChatWazobia AI.',
  keywords: ['Ayo game', 'Oware', 'Whot card game', 'Danfo game', 'Lagos games', 'African games', 'match-3', 'kente puzzle'],
  card: {
    eyebrow: 'Games',
    heading: 'African games,\nfree in the app.',
    subheading: 'Ayo · Danfo Rush · Whot · Pattern Puzzles · Market Match',
  },
  jsonLd: [gamesLd(GAMES)],
};

export default function GamesPage() {
  return (
    <>
      <PageHead kicker="Arcade" title="Games" lead="African games, free in the app." />
      <GameCards />
      <MarketMatchSpotlight />
      <CtaSection />
    </>
  );
}
