import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AIMessage } from '@/types/models';

const WELCOME_MESSAGE: AIMessage = {
  id: 'welcome-acharya',
  role: 'assistant',
  content:
    'Namaste! I am Acharya, your PURANAH study companion.\n\nAsk me about verses from the Bhagavad Gita, Rigveda, Yajurveda, Puranas, Ramayana, Mahabharata, Sanskrit terms like Dharma or Samatvam, or stories such as Samudra Manthan.',
  citations: [
    { scriptureId: 'bhagavad-gita', label: 'Bhagavad Gita 2.47', verseNumber: '2.47' },
    { scriptureId: 'rigveda', label: 'Rigveda 1.164.46', verseNumber: '1.164.46' },
  ],
  providerUsed: 'demo',
  isDemo: true,
  createdAt: new Date().toISOString(),
};

interface CompanionState {
  messages: AIMessage[];
  isGenerating: boolean;
  addMessage: (msg: AIMessage) => void;
  setGenerating: (val: boolean) => void;
  clearConversation: () => void;
}

export const useCompanionStore = create<CompanionState>()(
  persist(
    (set) => ({
      messages: [WELCOME_MESSAGE],
      isGenerating: false,
      addMessage: (msg) =>
        set((state) => ({ messages: [...state.messages.slice(-40), msg] })),
      setGenerating: (isGenerating) => set({ isGenerating }),
      clearConversation: () =>
        set({ messages: [{ ...WELCOME_MESSAGE, createdAt: new Date().toISOString() }] }),
    }),
    {
      name: 'puranah-companion-v1',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: (state) => ({ messages: state.messages }),
    }
  )
);
