'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { adminApi } from './api';
import AdminIcon from './AdminIcons';

// One person's texts (/admin/texts/?phone=… and the lead page; owner, December 16 2026; server side lib/sms.js, lib/smsInbox.js).
// Their texts and ours in order, a Claude draft waiting for the team's OK (edit it, Send, or Discard), a box to type a text, "Draft a reply
// with Claude", and "Record consent" when the person agreed to texts on the phone. Nothing Claude writes goes out until someone presses Send.
const STATUS = { 'dry-run': 'Dry run: not sent', queued: 'Queued', sent: 'Sent', delivered: 'Delivered', failed: 'Failed', undelivered: 'Not delivered', received: '' };
const when = (iso) => new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit', timeZone: 'America/Los_Angeles' });
const KIND = { series: 'Campaign text', ai: 'Claude draft, sent by', manual: 'Sent by' };

function segments(text) {
  const n = text.length;
  return n <= 160 ? 1 : Math.ceil(n / 153);
}

export default function SmsThread({ phone, pretty, lead, messages, suppressed, consent, textedUs, live, ai, compact = false }) {
  const router = useRouter();
  const [text, setText] = useState('');
  const [drafts, setDrafts] = useState(() => Object.fromEntries(messages.filter((m) => m.status === 'draft').map((m) => [m.id, m.body])));
  const [busy, setBusy] = useState('');
  const [msg, setMsg] = useState(null);
  const unread = messages.some((m) => m.direction === 'in' && !m.read_at);
  useEffect(() => {
    if (unread) adminApi('/api/admin/texts', { action: 'read', phone });
  }, [unread, phone]);
  useEffect(() => {
    setDrafts(Object.fromEntries(messages.filter((m) => m.status === 'draft').map((m) => [m.id, m.body])));
  }, [messages]);

  const canText = !suppressed && (consent || textedUs);
  const call = async (action, extra = {}, done) => {
    setBusy(action + (extra.draftId || extra.id || ''));
    setMsg(null);
    const res = await adminApi('/api/admin/texts', { action, phone, leadId: lead?.id || null, ...extra });
    setBusy('');
    if (!res.ok) return setMsg({ bad: true, text: res.error || 'That didn’t work.' });
    done?.(res);
    router.refresh();
  };
  const send = () => call('send', { body: text }, (res) => {
    setText('');
    setMsg({ text: res.live ? 'Sent.' : 'Saved as a dry run: texting is off until SMS_SENDING is on in Vercel.' });
  });

  return (
    <section className={'adm-card sms' + (compact ? ' sms-compact' : '')}>
      <div className="sms-head">
        <h2>
          <AdminIcon name="phone" /> Texts {compact ? '' : `with ${lead?.name || pretty}`}
        </h2>
        <p className="adm-note">
          {pretty}
          {suppressed ? ' · Texted STOP: no texts until they text START' : consent ? ' · Text consent on file' : textedUs ? ' · No consent on file, but they texted us: you can reply' : ' · No text consent on file'}
          {!live && ' · Dry run (SMS_SENDING is off)'}
        </p>
      </div>

      {messages.filter((m) => m.status !== 'draft').length === 0 && <p className="adm-note">No texts yet.</p>}
      <ol className="sms-list">
        {messages
          .filter((m) => m.status !== 'draft')
          .map((m) => (
            <li key={m.id} className={`sms-msg ${m.direction === 'in' ? 'in' : 'out'}${m.status === 'failed' || m.status === 'undelivered' ? ' bad' : ''}`}>
              <p>{m.body}</p>
              <span className="sms-meta">
                {when(m.created_at)}
                {m.direction === 'out' && ` · ${KIND[m.kind] || 'Sent by'}${m.sent_by && m.kind !== 'series' ? ` ${m.sent_by}` : ''}`}
                {STATUS[m.status] ? ` · ${STATUS[m.status]}` : ''}
                {m.error ? ` · ${m.error}` : ''}
              </span>
            </li>
          ))}
      </ol>

      {Object.entries(drafts).map(([id, body]) => (
        <div className="sms-draft" key={id}>
          <p className="sms-draft-label">Claude’s draft reply: read it, edit it, then send</p>
          <textarea value={body} onChange={(e) => setDrafts((d) => ({ ...d, [id]: e.target.value }))} rows={3} maxLength={1000} aria-label="Draft reply" />
          <div className="sms-row">
            <span className="sms-count">{body.length} characters · {segments(body)} text{segments(body) > 1 ? 's' : ''}</span>
            <button className="adm-btn" type="button" disabled={Boolean(busy)} onClick={() => call('discard', { id })}>
              Discard
            </button>
            <button className="adm-btn adm-btn-primary" type="button" disabled={Boolean(busy) || !canText || !body.trim()} onClick={() => call('send', { body, draftId: id })}>
              {busy === `send${id}` ? 'Sending…' : 'Send this reply'}
            </button>
          </div>
        </div>
      ))}

      {canText ? (
        <div className="sms-compose">
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={3} maxLength={1000} placeholder="Type a text…" aria-label="Your text" />
          <div className="sms-row">
            <span className="sms-count">{text.length} characters · {segments(text)} text{segments(text) > 1 ? 's' : ''}</span>
            {ai && textedUs && (
              <button className="adm-btn" type="button" disabled={Boolean(busy)} onClick={() => call('draft')}>
                {busy === 'draft' ? 'Drafting…' : 'Draft a reply with Claude'}
              </button>
            )}
            <button className="adm-btn adm-btn-primary" type="button" disabled={Boolean(busy) || !text.trim()} onClick={send}>
              {busy === 'send' ? 'Sending…' : 'Send text'}
            </button>
          </div>
        </div>
      ) : (
        !suppressed &&
        lead?.id && (
          <div className="sms-consent">
            <p className="adm-note">Automated and typed texts need their consent. If they agreed to calls and texts on the phone or in person, record it here.</p>
            <button
              className="adm-btn"
              type="button"
              disabled={Boolean(busy)}
              onClick={() => {
                if (window.confirm(`Record that ${lead.name || 'this person'} agreed to calls and texts from QRS? Only do this if they said yes.`)) call('consent');
              }}
            >
              Record their consent
            </button>
          </div>
        )
      )}
      {msg && <p className={'adm-msg ' + (msg.bad ? 'bad' : 'ok')}>{msg.text}</p>}
    </section>
  );
}
