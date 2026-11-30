'use client';

import { useEffect, useState } from 'react';
import { officeState } from '@/lib/officeHours';

// The office's open/closed state in the browser (lib/officeHours.js), re-checked every minute; also keeps <html data-office> current, so the CSS
// that swaps the call and form buttons follows a visitor who leaves a page open past 6 pm. null until the page has hydrated (the server can't know).
export default function useOfficeState() {
  const [state, setState] = useState(null);
  useEffect(() => {
    const check = () => {
      const s = officeState();
      document.documentElement.dataset.office = s.open ? 'open' : 'closed';
      setState((prev) => (prev && prev.open === s.open && prev.closes === s.closes && prev.next === s.next ? prev : s));
    };
    check();
    const t = setInterval(check, 60000);
    return () => clearInterval(t);
  }, []);
  return state;
}
