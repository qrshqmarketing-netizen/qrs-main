import { singleMetadata, SinglePage } from '@/components/templates/sectionPages';
import { REPAIR_ACTIONS } from '@/components/templates/shared';
import { FIRE } from '@/data/content';

// Content: FIRE_DAMAGE_ROOF_REPAIR in data/services/programs.js (owner, December 21 2026)
export const metadata = singleMetadata(FIRE);

export default function FireDamageRoofRepairPage() {
  return <SinglePage single={FIRE} actions={REPAIR_ACTIONS} />;
}
