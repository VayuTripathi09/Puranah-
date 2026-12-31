import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { BookmarkItem, PersonalNote, ReadingProgress, SyncQueueItem } from '@/types/models';

interface LibraryState {
  progressByScripture: Record<string, ReadingProgress>;
  bookmarks: BookmarkItem[];
  notes: PersonalNote[];
  offlineScriptureIds: string[];
  syncQueue: SyncQueueItem[];
  lastSyncedAt: string | null;

  // Gamification & devotional practice
  xp: number;
  streakDays: number;
  japaCurrentRound: number; // 0..108
  japaTotalBeads: number;
  japaCompletedRounds: number;
  quizCorrectTotal: number;
  quizAnsweredTotal: number;

  // Actions
  recordProgress: (progress: Omit<ReadingProgress, 'updatedAt'>) => void;
  toggleBookmark: (item: Omit<BookmarkItem, 'createdAt'>) => boolean;
  isBookmarked: (id: string) => boolean;
  saveNote: (note: Omit<PersonalNote, 'updatedAt'>) => void;
  deleteNote: (id: string) => void;
  toggleOfflineScripture: (scriptureId: string) => void;
  incrementJapaBead: () => { roundCompleted: boolean };
  resetJapaRound: () => void;
  recordQuizAnswer: (correct: boolean) => void;
  addXp: (amount: number) => void;
  markQueueFlushed: (syncedIds: string[]) => void;
  removeBookmark: (id: string) => void;
}

function makeSyncId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      progressByScripture: {
        'bhagavad-gita': {
          scriptureId: 'bhagavad-gita',
          chapterId: 'bg-ch-2',
          lastVerseId: 'bg-2-47',
          percentComplete: 18,
          updatedAt: new Date().toISOString(),
        },
      },
      bookmarks: [
        {
          id: 'verse-bg-2-47',
          kind: 'verse',
          refId: 'bg-2-47',
          scriptureId: 'bhagavad-gita',
          chapterId: 'bg-ch-2',
          title: 'Bhagavad Gita 2.47',
          subtitle: 'Sankhya Yoga — Karma Yoga',
          snippet: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।',
          createdAt: new Date().toISOString(),
        },
      ],
      notes: [],
      offlineScriptureIds: ['bhagavad-gita', 'rigveda'],
      syncQueue: [],
      lastSyncedAt: null,

      xp: 120,
      streakDays: 3,
      japaCurrentRound: 0,
      japaTotalBeads: 0,
      japaCompletedRounds: 0,
      quizCorrectTotal: 0,
      quizAnsweredTotal: 0,

      recordProgress: (progress) => {
        const now = new Date().toISOString();
        const entry: ReadingProgress = { ...progress, updatedAt: now };
        set((state) => ({
          progressByScripture: {
            ...state.progressByScripture,
            [progress.scriptureId]: entry,
          },
          syncQueue: [
            ...state.syncQueue.slice(-49),
            {
              id: makeSyncId('prog'),
              entity: 'progress',
              action: 'upsert',
              payload: entry as unknown as Record<string, unknown>,
              createdAt: now,
              attempts: 0,
            },
          ],
        }));
      },

      toggleBookmark: (item) => {
        const exists = get().bookmarks.some((b) => b.id === item.id);
        const now = new Date().toISOString();
        if (exists) {
          set((state) => ({
            bookmarks: state.bookmarks.filter((b) => b.id !== item.id),
            syncQueue: [
              ...state.syncQueue.slice(-49),
              {
                id: makeSyncId('bm-del'),
                entity: 'bookmark',
                action: 'delete',
                payload: { id: item.id },
                createdAt: now,
                attempts: 0,
              },
            ],
          }));
          return false;
        }
        const created: BookmarkItem = { ...item, createdAt: now };
        set((state) => ({
          bookmarks: [created, ...state.bookmarks],
          xp: state.xp + 5,
          syncQueue: [
            ...state.syncQueue.slice(-49),
            {
              id: makeSyncId('bm-add'),
              entity: 'bookmark',
              action: 'upsert',
              payload: created as unknown as Record<string, unknown>,
              createdAt: now,
              attempts: 0,
            },
          ],
        }));
        return true;
      },

      removeBookmark: (id) => {
        set((state) => ({
          bookmarks: state.bookmarks.filter((b) => b.id !== id),
        }));
      },

      isBookmarked: (id) => get().bookmarks.some((b) => b.id === id),

      saveNote: (note) => {
        const now = new Date().toISOString();
        const entry: PersonalNote = { ...note, updatedAt: now };
        set((state) => {
          const filtered = state.notes.filter((n) => n.id !== note.id);
          return {
            notes: [entry, ...filtered],
            xp: state.xp + 10,
            syncQueue: [
              ...state.syncQueue.slice(-49),
              {
                id: makeSyncId('note'),
                entity: 'note',
                action: 'upsert',
                payload: entry as unknown as Record<string, unknown>,
                createdAt: now,
                attempts: 0,
              },
            ],
          };
        });
      },

      deleteNote: (id) => {
        set((state) => ({
          notes: state.notes.filter((n) => n.id !== id),
        }));
      },

      toggleOfflineScripture: (scriptureId) => {
        set((state) => {
          const exists = state.offlineScriptureIds.includes(scriptureId);
          return {
            offlineScriptureIds: exists
              ? state.offlineScriptureIds.filter((id) => id !== scriptureId)
              : [...state.offlineScriptureIds, scriptureId],
          };
        });
      },

      incrementJapaBead: () => {
        const current = get().japaCurrentRound + 1;
        const roundCompleted = current >= 108;
        const now = new Date().toISOString();
        set((state) => ({
          japaCurrentRound: roundCompleted ? 0 : current,
          japaTotalBeads: state.japaTotalBeads + 1,
          japaCompletedRounds: roundCompleted
            ? state.japaCompletedRounds + 1
            : state.japaCompletedRounds,
          xp: state.xp + (roundCompleted ? 54 : 1),
          syncQueue: roundCompleted
            ? [
                ...state.syncQueue.slice(-49),
                {
                  id: makeSyncId('japa'),
                  entity: 'japa',
                  action: 'upsert',
                  payload: { beads: 108, completedAt: now },
                  createdAt: now,
                  attempts: 0,
                },
              ]
            : state.syncQueue,
        }));
        return { roundCompleted };
      },

      resetJapaRound: () => set({ japaCurrentRound: 0 }),

      recordQuizAnswer: (correct) => {
        set((state) => ({
          quizAnsweredTotal: state.quizAnsweredTotal + 1,
          quizCorrectTotal: state.quizCorrectTotal + (correct ? 1 : 0),
          xp: state.xp + (correct ? 25 : 5),
        }));
      },

      addXp: (amount) => set((state) => ({ xp: state.xp + amount })),

      markQueueFlushed: (syncedIds) => {
        set((state) => ({
          syncQueue: state.syncQueue.filter((item) => !syncedIds.includes(item.id)),
          lastSyncedAt: new Date().toISOString(),
        }));
      },
    }),
    {
      name: 'puranah-library-v1',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
