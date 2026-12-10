import { DownloadCard } from '@/components/sections/download/download-card';
import type { Metadata } from '@/lib/seo/metadata';

export const metadata: Metadata = {
  title: 'Download',
  description: 'ChatWazobia AI is coming soon to the App Store and Google Play. Get notified when it launches.',
  card: { eyebrow: 'Download', heading: 'Coming soon to iPhone and Android.' },
};

export default function DownloadPage() {
  return <DownloadCard />;
}
