import { getSupabaseClient } from './client';
import type { SyncQueueItem } from '@/types/models';

export interface SyncResult {
  status: 'offline-demo' | 'unauthenticated' | 'synced' | 'partial' | 'error';
  syncedIds: string[];
  message: string;
}

/**
 * Flush offline-first mutations stored in Zustand/AsyncStorage to Supabase PostgreSQL.
 * Each table enforces Row Level Security (`auth.uid() = user_id`).
 */
export async function flushSyncQueue(
  queue: SyncQueueItem[],
  userId: string | null
): Promise<SyncResult> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      status: 'offline-demo',
      syncedIds: [],
      message: `Saved locally (${queue.length} pending). Connect Supabase env keys to enable cloud sync.`,
    };
  }
  if (!userId) {
    return {
      status: 'unauthenticated',
      syncedIds: [],
      message: 'Sign in from Profile to synchronize local progress to the cloud.',
    };
  }
  if (queue.length === 0) {
    return {
      status: 'synced',
      syncedIds: [],
      message: 'All progress and bookmarks are up to date.',
    };
  }

  const syncedIds: string[] = [];
  for (const item of queue) {
    try {
      if (item.entity === 'progress' && item.action === 'upsert') {
        const p = item.payload;
        const { error } = await supabase.from('reading_progress').upsert({
          user_id: userId,
          scripture_id: p.scriptureId,
          chapter_id: p.chapterId,
          last_verse_id: p.lastVerseId,
          percent_complete: p.percentComplete,
          updated_at: p.updatedAt,
        });
        if (!error) syncedIds.push(item.id);
      } else if (item.entity === 'bookmark') {
        if (item.action === 'delete') {
          const { error } = await supabase
            .from('bookmarks')
            .delete()
            .eq('user_id', userId)
            .eq('client_id', String(item.payload.id));
          if (!error) syncedIds.push(item.id);
        } else {
          const p = item.payload;
          const { error } = await supabase.from('bookmarks').upsert({
            user_id: userId,
            client_id: p.id,
            kind: p.kind,
            ref_id: p.refId,
            scripture_id: p.scriptureId ?? null,
            chapter_id: p.chapterId ?? null,
            title: p.title,
            subtitle: p.subtitle,
            snippet: p.snippet ?? null,
          });
          if (!error) syncedIds.push(item.id);
        }
      } else if (item.entity === 'note' && item.action === 'upsert') {
        const p = item.payload;
        const { error } = await supabase.from('notes').upsert({
          user_id: userId,
          client_id: p.id,
          scripture_id: p.scriptureId,
          chapter_id: p.chapterId,
          verse_id: p.verseId,
          verse_number: p.verseNumber,
          content: p.content,
          updated_at: p.updatedAt,
        });
        if (!error) syncedIds.push(item.id);
      } else if (item.entity === 'japa' && item.action === 'upsert') {
        const { error } = await supabase.from('japa_sessions').insert({
          user_id: userId,
          beads_completed: item.payload.beads ?? 108,
          completed_at: item.payload.completedAt,
        });
        if (!error) syncedIds.push(item.id);
      }
    } catch {
      // Keep item queued for next retry
    }
  }

  return {
    status:
      syncedIds.length === queue.length
        ? 'synced'
        : syncedIds.length > 0
          ? 'partial'
          : 'error',
    syncedIds,
    message:
      syncedIds.length === queue.length
        ? `Synchronized ${syncedIds.length} update(s) with Supabase.`
        : `Synchronized ${syncedIds.length}/${queue.length} update(s); remaining queued offline.`,
  };
}
