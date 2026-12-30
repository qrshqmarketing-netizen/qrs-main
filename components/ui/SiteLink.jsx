import Link from 'next/link';
import { ROOF_CHECK_HASH, START_PATH } from '@/data/start';
import { interactionTitle, labelFromChildren } from '@/lib/interactionTitle';
import SmartAnchor from './SmartAnchor';

// Links to other pages use Next.js <Link> (fast page changes).
// "#roof-check" (every Free Estimate / Request a Roof Survey link in the data files and the copy) is the address of the request steps, START_PATH:
// a click opens them in a window over the page (components/widgets/EstimatePopup.jsx), and without JavaScript the /start/ page opens.
// Other section links fall back to the home page when the section isn't on the current page.
// Phone, email and outside links stay plain <a>.
export default function SiteLink({ href, prefetch, title, children, target, ...props }) {
  const helpfulTitle = title || interactionTitle({ href, label: labelFromChildren(children), target });
  const linkProps = { ...props, title: helpfulTitle, target, children };
  if (href === ROOF_CHECK_HASH) return <Link href={START_PATH} prefetch={prefetch ?? false} {...linkProps} />;
  if (href.startsWith('/')) return <Link href={href} prefetch={prefetch} {...linkProps} />;
  if (href.startsWith('#') && href.length > 1) return <SmartAnchor href={href} {...linkProps} />;
  return <a href={href} {...linkProps} />;
}
