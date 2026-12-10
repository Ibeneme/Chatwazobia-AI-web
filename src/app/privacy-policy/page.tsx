import LegalLayout from '@/app/(legal)/layout';
import PrivacyPage, { metadata as privacy } from '@/app/(legal)/privacy/page';
import type { Metadata } from '@/lib/seo/metadata';

/** Old address of the privacy policy. Same content, canonical points at /privacy. */
export const metadata: Metadata = { ...privacy, canonical: '/privacy', breadcrumbs: [] };

export default function PrivacyPolicyAlias() {
  return (
    <LegalLayout>
      <PrivacyPage />
    </LegalLayout>
  );
}
