'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { POLL_TEMPLATES } from '@/data/pollTemplates';
import { adminApi } from './api';
import AdminIcon from './AdminIcons';

// A poll's editor (/admin/polls/new/ and /admin/polls/<id>/; server side lib/polls.js). The question, an optional line under it, 2 to 8 answers,
// whether several answers are allowed, an "Other" box, where it shows (end of articles, or a small card on any page), an optional page filter,
// whether visitors see the percentages after answering, and on or off. Answers are kept by id, so rewording one keeps its count.
const PLACEMENTS = [
  ['articles', 'End of every blog article'],
  ['site', 'Small card on any page (slides in halfway down)'],
];
const toForm = (p) => ((p = p || {}), {
  question: p.question || '',
  description: p.description || '',
  options: (p.options?.length ? p.options : [{}, {}]).map((o) => (typeof o === 'string' ? { label: o } : { id: o.id, label: o.label || '' })),
  multiple: Boolean(p.multiple),
  allow_other: Boolean(p.allow_other),
  show_results: p.show_results !== false,
  placement: p.placement || 'articles',
  path_prefix: p.path_prefix || '',
  active: Boolean(p.active),
});

export default function PollEditor({ poll, hasAnswers = false }) {
  const router = useRouter();
  const [form, setForm] = useState(() => toForm(poll));
  const [msg, setMsg] = useState(null);
  const [busy, setBusy] = useState('');
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const setOption = (i, label) => setForm((f) => ({ ...f, options: f.options.map((o, j) => (j === i ? { ...o, label } : o)) }));
  const removeOption = (i) => setForm((f) => ({ ...f, options: f.options.filter((_, j) => j !== i) }));

  async function save(patch = {}) {
    setBusy('save');
    setMsg(null);
    const body = { ...form, ...patch, options: form.options.filter((o) => o.label.trim()) };
    const res = await adminApi('/api/admin/polls', poll?.id ? { action: 'update', id: poll.id, poll: body } : { action: 'create', poll: body });
    setBusy('');
    if (!res.ok) return setMsg({ bad: true, text: res.error || 'Could not save.' });
    if (patch.active !== undefined) set('active', patch.active);
    setMsg({ text: patch.active === true ? 'Saved and live on the site (within a few minutes).' : 'Saved.' });
    if (!poll?.id && res.id) router.replace(`/admin/polls/${res.id}/`);
    router.refresh();
  }

  async function remove() {
    if (!window.confirm(hasAnswers ? 'Delete this poll and every answer to it? This can’t be undone.' : 'Delete this poll?')) return;
    setBusy('delete');
    const res = await adminApi('/api/admin/polls', { action: 'delete', id: poll.id });
    setBusy('');
    if (!res.ok) return setMsg({ bad: true, text: res.error || 'Could not delete.' });
    router.replace('/admin/polls/');
    router.refresh();
  }

  return (
    <form
      className="adm-card adm-poll-form"
      onSubmit={(e) => {
        e.preventDefault();
        save();
      }}
    >
      {!poll?.id && (
        <div className="adm-field">
          <span className="adm-label">Start from a template (optional)</span>
          <div className="adm-pills">
            {POLL_TEMPLATES.map((t) => (
              <button key={t.key} type="button" className="adm-btn" onClick={() => setForm(toForm(t.poll))}>
                {t.name}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="adm-field">
        <label htmlFor="pq">Question</label>
        <input id="pq" type="text" maxLength={200} value={form.question} onChange={(e) => set('question', e.target.value)} placeholder="What should we write about next?" required />
      </div>
      <div className="adm-field">
        <label htmlFor="pd">Line under the question (optional)</label>
        <input id="pd" type="text" maxLength={300} value={form.description} onChange={(e) => set('description', e.target.value)} />
      </div>
      <fieldset className="adm-field adm-poll-opts">
        <legend className="adm-label">Answers (2 to 8)</legend>
        {form.options.map((o, i) => (
          <div className="adm-poll-opt" key={o.id || `n${i}`}>
            <input type="text" maxLength={80} value={o.label} onChange={(e) => setOption(i, e.target.value)} aria-label={`Answer ${i + 1}`} placeholder={`Answer ${i + 1}`} />
            <button type="button" className="adm-icon-btn" onClick={() => removeOption(i)} disabled={form.options.length <= 2} aria-label={`Remove answer ${i + 1}`} title="Remove">
              <AdminIcon name="trash" />
            </button>
          </div>
        ))}
        {form.options.length < 8 && (
          <button type="button" className="adm-btn" onClick={() => set('options', [...form.options, { label: '' }])}>
            <AdminIcon name="plus" /> Add an answer
          </button>
        )}
        {hasAnswers && <span className="adm-hint">Rewording an answer keeps its count; removing one drops it from the results.</span>}
      </fieldset>
      <div className="adm-field">
        <label className="adm-check">
          <input type="checkbox" checked={form.multiple} onChange={(e) => set('multiple', e.target.checked)} /> Visitors can choose more than one answer
        </label>
        <label className="adm-check">
          <input type="checkbox" checked={form.allow_other} onChange={(e) => set('allow_other', e.target.checked)} /> Add a “Something else?” box for a few words
        </label>
        <label className="adm-check">
          <input type="checkbox" checked={form.show_results} onChange={(e) => set('show_results', e.target.checked)} /> Show the percentages after they answer
        </label>
      </div>
      <div className="adm-field">
        <label htmlFor="pp">Where it shows</label>
        <select id="pp" value={form.placement} onChange={(e) => set('placement', e.target.value)}>
          {PLACEMENTS.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </div>
      <div className="adm-field">
        <label htmlFor="pf">Only on pages under this address (optional)</label>
        <input id="pf" type="text" maxLength={120} value={form.path_prefix} onChange={(e) => set('path_prefix', e.target.value)} placeholder="/blog/ or /residential-roofing/" />
        <span className="adm-hint">Leave empty for every page. When two live polls fit a page, the newest one shows.</span>
      </div>
      {msg && <div className={`adm-msg ${msg.bad ? 'bad' : 'ok'}`} role={msg.bad ? 'alert' : 'status'}>{msg.text}</div>}
      <div className="adm-poll-actions">
        <button type="submit" className="adm-btn" disabled={busy !== ''}>
          {busy === 'save' ? 'Saving…' : 'Save'}
        </button>
        {form.active ? (
          <button type="button" className="adm-btn" disabled={busy !== ''} onClick={() => save({ active: false })}>
            Take it off the site
          </button>
        ) : (
          <button type="button" className="adm-btn adm-btn-primary" disabled={busy !== ''} onClick={() => save({ active: true })}>
            Save and put it live
          </button>
        )}
        {poll?.id && (
          <button type="button" className="adm-btn adm-btn-danger" disabled={busy !== ''} onClick={remove}>
            <AdminIcon name="trash" /> Delete
          </button>
        )}
      </div>
    </form>
  );
}
