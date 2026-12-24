import ProjectDetail, { projectMetadata } from '@/components/templates/ProjectDetail';
import { RIVERSIDE_PROJECT as page } from '@/data/pages/riverside-project';

export const metadata = projectMetadata(page);

export default function RiversideProjectPage() {
  return <ProjectDetail page={page} />;
}
