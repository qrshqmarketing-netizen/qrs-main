import { SectionService, serviceMetadata, serviceParams } from '@/components/templates/sectionPages';
import { SHINGLE } from '@/data/content';

// One page per entry in `services` in data/services/shingle.js (other addresses show the 404 page). Repair has its own layout and address folder (../repair/)
export const dynamicParams = false;
export const generateStaticParams = () => serviceParams(SHINGLE).filter((p) => p.service !== 'repair');

export async function generateMetadata({ params }) {
  return serviceMetadata(SHINGLE, (await params).service);
}

export default async function ShingleRoofingServicePage({ params }) {
  return <SectionService section={SHINGLE} slug={(await params).service} />;
}
