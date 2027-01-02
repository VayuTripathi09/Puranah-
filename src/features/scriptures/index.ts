import { DAILY_SHLOKA, SCRIPTURES, getScriptureById } from '@/data/scriptures';
import type { Scripture, ScriptureCategory } from '@/types/models';

export { DAILY_SHLOKA, SCRIPTURES, getScriptureById };

export function filterScriptures(options: {
  query?: string;
  category?: 'All' | ScriptureCategory;
  offlineOnly?: boolean;
  offlineIds?: string[];
}): Scripture[] {
  const normalizedQuery = options.query?.trim().toLowerCase() ?? '';
  const offlineSet = new Set(options.offlineIds ?? []);

  return SCRIPTURES.filter((scripture) => {
    if (options.category && options.category !== 'All' && scripture.category !== options.category) {
      return false;
    }
    if (options.offlineOnly && !offlineSet.has(scripture.id)) {
      return false;
    }
    if (!normalizedQuery) return true;
    const searchable = [
      scripture.title,
      scripture.sanskritTitle,
      scripture.subtitle,
      scripture.description,
      scripture.tradition,
      ...scripture.tags,
    ]
      .join(' ')
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}
