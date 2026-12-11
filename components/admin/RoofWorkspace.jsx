'use client';

// The team's measuring workspace (owner, December 8 2026, "like Nearmap"): /admin/measure/new/ and /admin/measure/<id>/. Type any address
// (or open a saved one, or come from a lead): Google's 3D view of the building with its camera controls, the roof picture with the editor
// and its Measure mode and layers (components/widgets/OutlineEditor.jsx, changes applied as they are made), every number read from the
// imagery beside it (lib/roofImagery.js, lib/roofShape.js), the full roof report, the printable report, and Save: a name, notes and a lead
// to link it to, kept in Supabase (lib/roofMeasurements.js) with the edits as map points so they come back on the same roof.
// Each address measured costs the same Google lookups as the Instant Quote (building insights, data layers, the 3D map).

import { useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { can3d, drawRoof3d, show3d } from '@/lib/roof3d';
import { fetchRoofImagery } from '@/lib/roofImagery';
import { EDGE_TYPES, ftIn } from '@/lib/roofEdges';
import { buildingInsights, DEMO, fmt, geocode, summarize } from '@/lib/roofQuote';
import { autoMaterials, editFromMap, editToMap, likelyMaterial, mixFor, shapeRoof, sizeFor } from '@/lib/roofShape';
import { useExtraSizes } from '@/lib/useExtraSizes';
import { printRoofReport } from '@/lib/printRoofReport';
import OutlineEditor from '@/components/widgets/OutlineEditor';
import MapControls from '@/components/widgets/MapControls';
import RoofReport from '@/components/widgets/RoofReport';
import AdminIcon from './AdminIcons';
import { adminApi } from './api';
import '@/components/widgets/InstantQuote.css';

const STEP_ERRORS = { addr: 'We couldn’t find that address. Add the city or ZIP code.', roof: 'Google has no roof data for this building yet.', api: 'Google didn’t answer. Try again in a moment.' };

export default function RoofWorkspace({ saved = null, lead = null, startAddress = '' }) {
  const router = useRouter();
  const [address, setAddress] = useState(saved?.address || startAddress || lead?.address || '');
  const [roof, setRoof] = useState(null);
  const [base, setBase] = useState(null);
  const [edit, setEdit] = useState(null);
  const [editorKey, setEditorKey] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [imgState, setImgState] = useState(''); // '', 'loading', 'none'
  const [name, setName] = useState(saved?.name || '');
  const [notes, setNotes] = useState(saved?.notes || '');
  const [linked, setLinked] = useState(lead ? { id: lead.id, name: lead.name, address: lead.address } : null);
  const [leadQ, setLeadQ] = useState('');
  const [leadHits, setLeadHits] = useState([]);
  const [id, setId] = useState(saved?.id || null);
  const [msg, setMsg] = useState(null); // { ok, text }
  const [saving, setSaving] = useState(false);
  const [has3d, setHas3d] = useState(null);
  const mapEl = useRef(null);
  const wrapEl = useRef(null);
  const pendingSaved = useRef(saved?.data?.edit || null);

  useEffect(() => setHas3d(can3d() && !DEMO), []);

  async function load(lat, lng, label) {
    setBusy(true);
    setError('');
    setBase(null);
    setImgState('loading');
    try {
      const r = summarize(await buildingInsights(lat, lng), label, { lat, lng });
      setRoof(r);
      try {
        const data = await fetchRoofImagery(r.center, r.bounds);
        setBase(data);
        setImgState(data?.picture ? '' : 'none');
        // A saved measurement: its edits, from map points back to this picture
        setEdit(pendingSaved.current && data?.picture ? editFromMap(data.picture, pendingSaved.current) : null);
        pendingSaved.current = null;
        setEditorKey((k) => k + 1);
      } catch {
        setImgState('none');
        setEdit(null);
      }
    } catch (e) {
      setRoof(null);
      setError(STEP_ERRORS[e] || STEP_ERRORS.api);
      setImgState('');
    } finally {
      setBusy(false);
    }
  }

  // A saved measurement opens on the building it was taken on
  useEffect(() => {
    if (saved) load(saved.data?.center?.lat ?? saved.lat, saved.data?.center?.lng ?? saved.lng, saved.address);
    else if (startAddress || lead?.address) find();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function find(e) {
    e?.preventDefault();
    const q = address.trim();
    if (!q || busy) return;
    try {
      const pt = await geocode(q);
      await load(pt.lat, pt.lng, pt.label || q);
    } catch (err) {
      setError(STEP_ERRORS[err] || STEP_ERRORS.addr);
    }
  }

  const shaped = useMemo(() => shapeRoof(base, roof, edit), [base, roof, edit]);
  const pic = base?.picture || null;
  const extraSizes = useExtraSizes(roof, pic, edit?.extras);
  const sqft = roof ? sizeFor(roof, pic, edit, extraSizes) : 0;
  // As marked by hand, else the materials found on their own (autoMaterials: Google's sections and the picture's colors)
  const mix = useMemo(() => {
    const m = mixFor(edit, roof, pic, extraSizes);
    if (m) return m;
    const found = autoMaterials(roof, pic);
    return found ? found.map((x) => ({ material: x.material, sqft: Math.round(x.share * sqft), auto: true })) : null;
  }, [edit, roof, pic, extraSizes, sqft]);
  const withExtras = Boolean(roof && sqft > roof.sqft);
  const rep = shaped?.report || null;
  const wallSqft = Math.round(rep?.parapet?.wallSqft || 0);
  const material = rep ? likelyMaterial(rep, roof?.rise || 0) : null;

  // The 3D view: on the building, the outline and shapes drawn on it; a tap re-measures the building there (a neighbor, a garage)
  useEffect(() => {
    if (!roof || !has3d || !mapEl.current) return;
    show3d(mapEl.current, roof, (p) => load(p.lat, p.lng, roof.label)).catch(() => setHas3d(false));
  }, [roof, has3d]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!roof || !has3d || !mapEl.current) return;
    const t = setTimeout(() => drawRoof3d(mapEl.current, roof, shaped?.outline, shaped?.holes || [], shaped?.sections || []).catch(() => {}), 80);
    return () => clearTimeout(t);
  }, [roof, has3d, shaped]);

  const onEdit = (pts, holes = [], sections = [], main = 'Shingle', extras = [], more = {}) =>
    setEdit({ pts, holes, sections, main, extras, solar: more.solar || [], edges: more.edges || [], measures: more.measures || [] });

  const sides = useMemo(() => {
    if (!roof?.facets?.length) return [];
    const by = new Map();
    for (const f of roof.facets) {
      const key = f.facing === 'Flat section' ? 'Flat parts' : f.facing.replace('-facing', '-facing side');
      const g = by.get(key) || { label: key, sqft: 0, count: 0, rises: [] };
      g.sqft += f.sqft; g.count += 1; g.rises.push(f.rise);
      by.set(key, g);
    }
    return [...by.values()].sort((a, b) => b.sqft - a.sqft).map((g) => {
      const rs = g.rises.filter((x) => x <= 14);
      const lo = Math.min(...(rs.length ? rs : g.rises)), hi = Math.max(...(rs.length ? rs : g.rises));
      return { ...g, pitch: g.label === 'Flat parts' ? 'Flat' : lo === hi ? `${lo}/12 pitch` : `${lo}–${hi}/12 pitch` };
    });
  }, [roof]);

  // Linking a lead: a search over the leads
  useEffect(() => {
    const q = leadQ.trim();
    if (q.length < 2) return setLeadHits([]);
    const t = setTimeout(async () => {
      const r = await adminApi('/api/admin/measurements', { action: 'leads', q });
      setLeadHits(r.ok ? r.leads : []);
    }, 300);
    return () => clearTimeout(t);
  }, [leadQ]);

  async function save() {
    if (!roof) return;
    setSaving(true);
    setMsg(null);
    const body = {
      action: 'save',
      id,
      name,
      notes,
      address: roof.label,
      lat: roof.center.latitude,
      lng: roof.center.longitude,
      lead_id: linked?.id || null,
      data: { center: { lat: roof.center.latitude, lng: roof.center.longitude }, edit: pic ? editToMap(pic, edit) : null },
      summary: {
        sqft,
        squares: Math.round(((sqft + wallSqft) / 100) * 10) / 10,
        pitch: roof.rise,
        parapetSqft: wallSqft || undefined,
        material: material || undefined,
        treesSqft: rep?.trees?.overSqft || undefined,
        lowSpots: rep?.lowSpots?.length || undefined,
        solarPanels: rep?.solar?.panels || undefined,
        measures: edit?.measures?.length || undefined,
        imagery: roof.date || undefined,
      },
    };
    const r = await adminApi('/api/admin/measurements', body);
    setSaving(false);
    if (!r.ok) return setMsg({ ok: false, text: r.error || 'Could not save.' });
    setMsg({ ok: true, text: 'Saved.' });
    if (!id && r.row?.id) {
      setId(r.row.id);
      router.replace(`/admin/measure/${r.row.id}/`);
    }
  }

  async function remove() {
    if (!id || !confirm('Delete this saved measurement? This can’t be undone.')) return;
    const r = await adminApi('/api/admin/measurements', { action: 'delete', id });
    if (!r.ok) return setMsg({ ok: false, text: r.error || 'Could not delete.' });
    router.push('/admin/measure/');
  }

  const print = () => printRoofReport({ roof, imagery: shaped, areaSqft: sqft, adjusted: withExtras, mix, sides });
  const rows = roof
    ? [
        [withExtras ? 'Roof area (measured + added roof)' : 'Roof area (measured)', `${fmt(sqft)} sq ft`],
        ['Squares', `${((sqft + wallSqft) / 100).toFixed(1)}${wallSqft ? ' with parapets' : ''}`],
        ['Main pitch', `${roof.rise}/12`],
        ...(mix || []).map((x) => [x.material + ' (marked)', `${fmt(x.sqft)} sq ft`]),
        rep && ['Footprint, from above', `${fmt(rep.footprintSqft)} sq ft`],
        rep?.heightFt && ['Highest point', `about ${rep.heightFt} ft`],
        ...(rep?.edges ? EDGE_TYPES.filter(([k]) => k !== 'unknown' && rep.edges[k] > 0.5).map(([k, label]) => [label, ftIn(rep.edges[k])]) : []),
        rep?.parapet?.avgFt && ['Parapet height', `about ${rep.parapet.avgFt.toFixed(1)} ft`],
        wallSqft > 0 && ['Parapet walls (roofing area)', `${fmt(wallSqft)} sq ft`],
        material && ['Likely material', material],
        rep && ['Solar panels', rep.solar ? `about ${fmt(rep.solar.sqft)} sq ft, ${rep.solar.panels} panels` : 'none found'],
        rep && ['Raised items', `${rep.items.length || 'none'}`],
        rep && ['Trees over the roof', rep.trees ? `about ${fmt(rep.trees.overSqft)} sq ft (+${fmt(rep.trees.nearSqft)} at the edge)` : 'none found'],
        rep?.lowSpots?.length > 0 && ['Possible low spots', `${rep.lowSpots.length}`],
        roof.date && ['Imagery from', roof.date],
      ].filter(Boolean)
    : [];

  return (
    <div className="rw">
      <form className="rw-find adm-card" onSubmit={find}>
        <label htmlFor="rwAddr">Address</label>
        <input id="rwAddr" className="adm-input" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street, city, ZIP" autoComplete="street-address" />
        <button className="adm-btn adm-btn-primary" type="submit" disabled={busy || !address.trim()}>
          <AdminIcon name="search" /> {busy ? 'Measuring…' : roof ? 'Measure another' : 'Measure'}
        </button>
        {roof && <a className="adm-btn" href={`https://www.google.com/maps/search/?api=1&query=${roof.center.latitude},${roof.center.longitude}`} target="_blank" rel="noopener noreferrer">Open in Google Maps</a>}
        {error && <p className="rw-error" role="alert">{error}</p>}
        {DEMO && <p className="rw-error">The Google key isn’t set here (NEXT_PUBLIC_GOOGLE_MAPS_KEY), so this shows sample data without the picture.</p>}
      </form>

      {roof && (
        <div className="rw-grid">
          <div className="rw-main">
            {has3d && (
              <div className="rw-map adm-card" ref={wrapEl}>
                <div className="rw-map-in" ref={mapEl} />
                <MapControls host={mapEl} wrap={wrapEl} active={Boolean(roof) && !busy} />
                <p className="rw-tip">Tap a building in the 3D view to measure that one instead (a neighbor, a garage).</p>
              </div>
            )}
            {pic ? (
              <OutlineEditor
                key={editorKey}
                inline
                autoApply
                picture={pic}
                start={edit?.pts || pic.outline}
                startHoles={edit?.holes || []}
                startSections={edit?.sections || []}
                startExtras={edit?.extras || []}
                startSolar={edit?.solar || null}
                startEdges={edit?.edges || []}
                startMeasures={edit?.measures || []}
                startMain={edit?.main || (roof.rise < 2 ? 'Flat' : 'Shingle')}
                facets={shaped?.picture?.facets}
                report={base.report}
                edgeCtx={base.edgeCtx}
                rise={roof.rise}
                original={pic.outline}
                edited={Boolean(edit?.pts)}
                onSave={onEdit}
                onCancel={() => {}}
              />
            ) : (
              <p className="adm-card rw-wait">{imgState === 'loading' ? 'Reading Google’s aerial picture and height data…' : 'Google has no aerial picture or height data for this roof, so only the measurements above are available.'}</p>
            )}
            {shaped && (
              <details className="adm-card rw-report">
                <summary>Full roof report</summary>
                <RoofReport roof={roof} imagery={shaped} areaSqft={sqft} adjusted={withExtras} mix={mix} showColors={false} />
              </details>
            )}
          </div>

          <aside className="rw-side">
            <section className="adm-card">
              <h2>Roof data</h2>
              <p className="rw-addr">{roof.label}</p>
              <dl className="adm-dl rw-dl">
                {rows.map(([k, v]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              {sides.length > 0 && (
                <details className="rw-sides">
                  <summary>Roof sides ({sides.length})</summary>
                  <ul>{sides.map((g) => <li key={g.label}><span>{g.label} · {g.pitch}</span><b>{fmt(g.sqft)} sq ft</b></li>)}</ul>
                </details>
              )}
              <p className="rw-note">From Google’s imagery and height data, so approximate. Ridges, hips and valleys are measured on site.</p>
              <button type="button" className="adm-btn adm-btn-block" onClick={print}><AdminIcon name="articles" /> Print or save the report</button>
            </section>

            <section className="adm-card">
              <h2>{id ? 'Saved measurement' : 'Save this measurement'}</h2>
              <div className="adm-field">
                <label htmlFor="rwName">Name</label>
                <input id="rwName" className="adm-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Smith re-roof" maxLength={120} />
              </div>
              <div className="adm-field">
                <span className="rw-label">Lead</span>
                {linked ? (
                  <p className="rw-linked">
                    <Link href={`/admin/leads/${linked.id}/`}>{linked.name || 'Lead'}</Link>
                    {linked.address ? <small> · {linked.address}</small> : null}
                    <button type="button" className="rw-x" aria-label="Unlink the lead" onClick={() => setLinked(null)}>×</button>
                  </p>
                ) : (
                  <>
                    <input className="adm-input" value={leadQ} onChange={(e) => setLeadQ(e.target.value)} placeholder="Search leads by name, phone or address" aria-label="Search leads" />
                    {leadHits.length > 0 && (
                      <ul className="rw-hits">
                        {leadHits.map((l) => (
                          <li key={l.id}>
                            <button type="button" onClick={() => { setLinked(l); setLeadQ(''); setLeadHits([]); }}>
                              <b>{l.name || l.phone || 'Lead'}</b> {l.address ? <small>{l.address}</small> : null}
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                )}
              </div>
              <div className="adm-field">
                <label htmlFor="rwNotes">Notes</label>
                <textarea id="rwNotes" className="adm-input" rows={4} value={notes} onChange={(e) => setNotes(e.target.value)} maxLength={5000} placeholder="What you saw, what to check on site" />
              </div>
              <div className="rw-actions">
                <button type="button" className="adm-btn adm-btn-primary" onClick={save} disabled={saving}>
                  <AdminIcon name="check" /> {saving ? 'Saving…' : id ? 'Save changes' : 'Save'}
                </button>
                {id && <button type="button" className="adm-btn adm-btn-danger" onClick={remove}><AdminIcon name="trash" /> Delete</button>}
              </div>
              {msg && <p className={msg.ok ? 'rw-ok' : 'rw-error'} role="status">{msg.text}</p>}
            </section>
          </aside>
        </div>
      )}
    </div>
  );
}
