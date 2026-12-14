import { singleMetadata, SinglePage } from '@/components/templates/sectionPages';
import { REPAIR_ACTIONS } from '@/components/templates/shared';
import { STORM } from '@/data/content';

// Content: STORM_DAMAGE_ROOF_REPAIR in data/services/programs.js (split from the emergency page, December 14 2026)
export const metadata = singleMetadata(STORM);

export default function StormDamageRoofRepairPage() {
  return <SinglePage single={STORM} actions={REPAIR_ACTIONS} />;
}
