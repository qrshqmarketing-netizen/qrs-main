// GET: whether this browser is signed in to the team dashboard. The Instant Quote asks, so the roof report's print and save buttons show
// only to signed-in team members (owner, December 8 2026). Answers only yes or no; never cached.
import { isAdmin } from '@/lib/adminAuth';

export const dynamic = 'force-dynamic';

export async function GET() {
  let admin = false;
  try {
    admin = await isAdmin();
  } catch {
    admin = false;
  }
  return Response.json({ admin }, { headers: { 'Cache-Control': 'no-store, private' } });
}
