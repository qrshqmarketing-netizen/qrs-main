import { SectionService, serviceMetadata, serviceParams } from '@/components/templates/sectionPages';
import { SHINGLE } from '@/data/content';

// One page per entry in `services` in data/services/shingle.js (other addresses show the 404 page). Repair and replacement have their own layouts and address folders
export const dynamicParams = false;
export const generateStaticParams = () => serviceParams(SHINGLE).filter((p) => !['repair', 'replacement'].includes(p.service));

export async function generateMetadata({ params }) {
  return serviceMetadata(SHINGLE, (await params).service);
}

export default async function ShingleRoofingServicePage({ params }) {
  return <SectionService section={SHINGLE} slug={(await params).service} />;
}
