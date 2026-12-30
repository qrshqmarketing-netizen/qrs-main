import { singleMetadata, SinglePage } from '@/components/templates/sectionPages';
import { FINANCING } from '@/data/content';
import { PHONE, TEL } from '@/data/site';

// Content: ROOF_FINANCING in data/services/programs.js. The first button opens the estimate window with the replacement answer
// and a note that it's about financing (financingFromLink in data/start.js).
export const metadata = singleMetadata(FINANCING);

export default function RoofFinancingPage() {
  return (
    <SinglePage
      single={FINANCING}
      actions={[
        { label: 'Get Financing Options', href: '/start/?need=replacement&about=financing', style: 'gold' },
        { label: `Call ${PHONE}`, href: TEL, style: 'line' },
      ]}
    />
  );
}
