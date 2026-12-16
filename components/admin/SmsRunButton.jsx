'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { adminApi } from './api';

// "Run now" on /admin/texts/: enrolls the leads that finished a campaign's emails and sends the texts that are due (only inside texting hours)
export default function SmsRunButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const run = async () => {
    setBusy(true);
    setMsg('');
    const r = await adminApi('/api/admin/texts', { action: 'run' });
    setBusy(false);
    if (!r.ok) return setMsg(r.error || 'The run didn’t work.');
    const bits = [`${r.enrolled || 0} added to a text series`, r.live ? `${r.sent || 0} sent` : `${r.dryRun || 0} saved as a dry run`];
    if (r.skippedNoConsent) bits.push(`${r.skippedNoConsent} skipped (no consent on file)`);
    if (r.replied) bits.push(`${r.replied} stopped because they replied`);
    if (r.note) bits.push(r.note);
    if (!r.campaigns) bits.push('no active campaign has texts yet');
    setMsg(bits.join(' · '));
    router.refresh();
  };
  return (
    <span className="sms-run">
      <button className="adm-btn" type="button" onClick={run} disabled={busy}>
        {busy ? 'Running…' : 'Run the text series now'}
      </button>
      {msg && <span className="adm-note">{msg}</span>}
    </span>
  );
}
