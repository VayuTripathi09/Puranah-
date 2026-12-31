import { create } from 'zustand';
import type { AudioTrack } from '@/types/models';

interface AudioState {
  currentTrack: AudioTrack | null;
  isPlaying: boolean;
  isLooping: boolean;
  positionSec: number;
  durationSec: number;
  isMuted: boolean;
  sleepTimerMinutes: number | null;
  setCurrentTrack: (track: AudioTrack | null) => void;
  setIsPlaying: (val: boolean) => void;
  setIsLooping: (val: boolean) => void;
  setProgress: (positionSec: number, durationSec: number) => void;
  setMuted: (val: boolean) => void;
  setSleepTimer: (mins: number | null) => void;
}

export const useAudioStore = create<AudioState>((set) => ({
  currentTrack: null,
  isPlaying: false,
  isLooping: true,
  positionSec: 0,
  durationSec: 0,
  isMuted: false,
  sleepTimerMinutes: null,
  setCurrentTrack: (currentTrack) =>
    set({
      currentTrack,
      positionSec: 0,
      durationSec: currentTrack?.durationSeconds ?? 0,
    }),
  setIsPlaying: (isPlaying) => set({ isPlaying }),
  setIsLooping: (isLooping) => set({ isLooping }),
  setProgress: (positionSec, durationSec) => set({ positionSec, durationSec }),
  setMuted: (isMuted) => set({ isMuted }),
  setSleepTimer: (sleepTimerMinutes) => set({ sleepTimerMinutes }),
}));
