// Display order for side projects, shared by the homepage and /projects.
// Projects not listed here are not shown on /projects.
export const PROJECT_ORDER = [
  'docukit',
  'vittuno',
  'habitflow',
  'beautify-whatsapp-export',
  'barcelona-match-cron',
  'careers360-scrapper',
] as const;

export function sortByProjectOrder<T extends { id: string }>(entries: T[]): T[] {
  return PROJECT_ORDER.map((id) => entries.find((e) => e.id === id)).filter(
    (e): e is T => e != null,
  );
}
