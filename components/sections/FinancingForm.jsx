import QuickLeadForm from '@/components/widgets/QuickLeadForm';
import './FinancingForm.css';

// The financing form on /roof-financing/ (owner, December 4 2026): the hero's first button ("Get Financing Options", which used to open the Instant
// Quote's example payments) scrolls here. A short request (name, phone, optional email, ZIP) through QuickLeadForm, so it lands like every other
// request (email, Google Sheet, Supabase, utm tags, then /thank-you/), with the service "Roof replacement" and a message that says it's a financing
// request. Only what the page already says: Momnt Financing or Service Financing, home roof replacements, subject to credit approval, the written
// scope and price first. We don't take the credit application ourselves: a roofer calls, and we point the homeowner to the lender's application.
const POINTS = [
  'For home roof replacements',
  'Through Momnt Financing or Service Financing',
  'Your written scope and price come first',
  'Financing is subject to credit approval',
];

export default function FinancingForm() {
  return (
    <section className="section fin-form" id="financing-form" aria-labelledby="fin-form-title">
      <div className="container fin-inner">
        <div className="fin-copy">
          <p className="eyebrow">Financing form</p>
          <h2 id="fin-form-title">Ask about monthly payments for your new roof</h2>
          <p>
            Leave your details and a roofer will call you. We start with a free roof evaluation and a written scope and price, then walk you through
            monthly payments and point you to the financing application. Asking doesn’t commit you to anything.
          </p>
          <ul>
            {POINTS.map((p) => (
              <li key={p}>
                <span className="fin-tick" aria-hidden="true">✓</span> {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="fin-card">
          <QuickLeadForm
            title="Financing form"
            text="A roofer calls you to talk through your roof and your payment options."
            service="Roof replacement"
            note="Financing request (roof financing page): wants monthly payment options through Momnt Financing or Service Financing."
            leadSource="financing_form"
            button="Request Financing Options"
            fine="No obligation. Financing is subject to credit approval."
          />
        </div>
      </div>
    </section>
  );
}
