'use client';

import { usePathname } from '@/lib/sitePath';

// Leaves out what's inside on the two home pages (/ and /es/): the chat bubble (owner, December 29 2026: "Remove the ai chat button on homepage only").
export default function HideOnHome({ children }) {
  return ['/', '/es', '/es/'].includes(usePathname()) ? null : children;
}
