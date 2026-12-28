import T from './T';
import { PREFERRED_SOURCE_URL } from '@/data/site';
import './PreferredSource.css';

// A small pill that opens Google's preferred-sources page for this site in a new tab (owner, October 28 2026).
// Shown only in the footer, on every page (owner, November 4 2026; it used to sit on articles, the blog index, the FAQ and the glossary).
export default function PreferredSource({ className = '' }) {
  return (
    <p className={`pref-source ${className}`.trim()}>
      <a href={PREFERRED_SOURCE_URL} target="_blank" rel="noopener noreferrer">
        <span className="pref-star" aria-hidden="true">★</span>
        <T>Add QRS as a preferred source on Google</T>
        <span className="sr-only"> <T>(opens in a new tab)</T></span>
      </a>
    </p>
  );
}
