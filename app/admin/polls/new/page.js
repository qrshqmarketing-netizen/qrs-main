import { redirect } from 'next/navigation';
import PageHead from '@/components/admin/PageHead';
import PollEditor from '@/components/admin/PollEditor';
import { isAdmin } from '@/lib/adminAuth';

// /admin/polls/new/: a new poll, off until "Save and put it live"
export default async function NewPollPage() {
  if (!(await isAdmin())) redirect('/admin/');
  return (
    <div className="adm-page">
      <PageHead crumbs={[{ label: 'Dashboard', href: '/admin/' }, { label: 'Polls', href: '/admin/polls/' }, { label: 'New' }]} title="New poll" text="Write a question and its answers, or start from a template. It stays off the site until you put it live." />
      <PollEditor poll={null} />
    </div>
  );
}
