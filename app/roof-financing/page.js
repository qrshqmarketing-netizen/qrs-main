import { singleMetadata, SinglePage } from '@/components/templates/sectionPages';
import { FINANCING } from '@/data/content';
import { PHONE, TEL } from '@/data/site';

// Content: ROOF_FINANCING in data/services/programs.js. The first button scrolls to the financing form under the overview
// (components/sections/FinancingForm.jsx; owner, December 4 2026: it used to open the Instant Quote's example payments).
export const metadata = singleMetadata(FINANCING);

export default function RoofFinancingPage() {
  return (
    <SinglePage
      single={FINANCING}
      actions={[
        { label: 'Get Financing Options', href: '#financing-form', style: 'gold' },
        { label: `Call ${PHONE}`, href: TEL, style: 'line' },
      ]}
    />
  );
}
