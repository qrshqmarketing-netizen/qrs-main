import { singleMetadata, SinglePage } from '@/components/templates/sectionPages';
import { REPAIR_ACTIONS } from '@/components/templates/shared';
import { FLASHING } from '@/data/content';

// Content: ROOF_FLASHING_REPAIR in data/services/programs.js (owner, December 21 2026)
export const metadata = singleMetadata(FLASHING);

export default function RoofFlashingRepairPage() {
  return <SinglePage single={FLASHING} actions={REPAIR_ACTIONS} />;
}
