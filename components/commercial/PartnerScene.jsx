'use client';

import { Live } from '@/components/roof3d/RoofScene';

// The building going up beside the contractors' text (components/roof3d/partner.js)
export default function PartnerScene() {
  return <Live name="partner" what="the building site" className="r3-roof r3-site" />;
}
