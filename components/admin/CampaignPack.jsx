'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { statusLabel } from '@/lib/leadStatuses';
import { adminApi } from './api';

// "Recommended campaigns" on /admin/campaigns/ (owner, December 14 2026; the series are lib/campaignTemplates.js and EL_NINO_TEMPLATE in
// lib/drips.js): one per step of the lead pipeline. "Add all" (or one at a time) adds the ones not there yet, paused; the team reads each one,
// sends a test and switches it on. Added ones link to their campaign.
const WHO = { all: 'everyone', home: 'homeowners', commercial: 'commercial & HOA' };

export default function CampaignPack({ templates, existing }) {
  const router = useRouter();
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState(null);
  const missing = templates.filter((t) => !existing[t.name]);

  const add = async (keys) => {
    setBusy(keys ? keys[0] : 'all');
    setMsg(null);
    const res = await adminApi('/api/admin/campaigns', { action: 'install', keys });
    setBusy('');
    if (!res.ok) return setMsg({ bad: true, text: res.error || 'Could not add them.' });
    setMsg({ text: res.added?.length ? `Added ${res.added.length}, paused. Open each one, read it, send yourself a test, then press Start sending.` : 'They are all here already.' });
    router.refresh();
  };

  return (
    <section className="adm-card adm-pack" aria-labelledby="pack-title">
      <div className="adm-pack-head">
        <div>
          <h2 id="pack-title">Recommended campaigns</h2>
          <p className="adm-hint">
            One series for each step of your lead pipeline. Each lead gets the email that moves it to the next step, and the series stops by itself when you move the lead on. Keep lead statuses up to date (use <b>Estimate sent</b> once the written price is out) and they work for you. No address gets more than one campaign email every 3 days.
          </p>
        </div>
        {missing.length > 0 && (
          <button className="adm-btn adm-btn-primary" type="button" disabled={Boolean(busy)} onClick={() => add(null)}>
            {busy === 'all' ? 'Adding…' : `Add all ${missing.length} (paused)`}
          </button>
        )}
      </div>
      {msg && <div className={'adm-msg ' + (msg.bad ? 'bad' : 'ok')}>{msg.text}</div>}
      <ol className="adm-pack-list">
        {templates.map((t) => {
          const have = existing[t.name];
          return (
            <li key={t.key}>
              <div>
                <b>{t.name}</b>
                <span className="adm-pack-meta">
                  {statusLabel(t.audience_status)} leads · {WHO[t.segment || 'all']} · {t.steps.length} email{t.steps.length === 1 ? '' : 's'} over {t.steps.reduce((d, s) => d + (s.delay_days || 0), 0)} days
                </span>
                <p>{t.why}</p>
              </div>
              {have ? (
                <Link className="adm-btn" href={`/admin/campaigns/${have.id}/`}>
                  {have.active ? 'Sending · open' : 'Added · open'}
                </Link>
              ) : (
                <button className="adm-btn" type="button" disabled={Boolean(busy)} onClick={() => add([t.key])}>
                  {busy === t.key ? 'Adding…' : 'Add'}
                </button>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
