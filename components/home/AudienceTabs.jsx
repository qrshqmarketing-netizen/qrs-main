import Mark from '@/components/ui/Mark';
import { AUDIENCES } from '@/data/audiences';
import { BUSINESS } from '@/data/site';
import AudienceTabsPanel from './AudienceTabsPanel';
import './AudienceTabs.css';

// "Find the right roofing for your property" (home page, owner, November 30 2026, after legitscript.com): pill tabs per audience (data/audiences.js),
// each panel with its service pages as linked cards, who it is for, one button, a credentials seal and one piece of proof. Every panel is in the
// HTML (the ones not chosen are hidden), so all the links stay crawlable and work without JavaScript.
export default function AudienceTabs() {
  return (
    <section className="section aud" aria-labelledby="aud-title">
      <div className="container">
        <div className="aud-head">
          <p className="eyebrow">Who we roof for</p>
          <h2 id="aud-title"><Mark text="Find the right roofing for your __property__" /></h2>
          <p className="aud-lead">Whether you own a home, sit on an HOA board, manage a portfolio or run a commercial building, start with the roofing that fits it.</p>
        </div>
        <AudienceTabsPanel audiences={AUDIENCES} license={BUSINESS.license} />
      </div>
    </section>
  );
}
