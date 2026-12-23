import { DEFAULT_GRADE, HERO_GRADES } from '@/data/heroGrades';

// The color balance of a hero photo as CSS variables, read by .hero-grade (app/globals.css). Set both on the element around the photo.
export function heroGrade(src = '') {
  const [b, c, s, tint] = HERO_GRADES[src.replace(/^.*\/(?=projects\/)|^\/images\//, '')] || DEFAULT_GRADE;
  return { '--hg-b': b, '--hg-c': c, '--hg-s': s, '--hg-tint': tint };
}
