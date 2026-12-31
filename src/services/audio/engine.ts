import { createAudioPlayer, type AudioPlayer } from 'expo-audio';
import { useAudioStore } from '@/store/useAudioStore';
import type { AudioTrack } from '@/types/models';

const AUDIO_SOURCES = {
  tanpura: require('@/assets/audio/tanpura-ambient.wav'),
  bell: require('@/assets/audio/temple-bell.wav'),
} as const;

let activePlayer: AudioPlayer | null = null;
let bellPlayer: AudioPlayer | null = null;
let activeAssetKey: 'tanpura' | 'bell' | null = null;

function disposeActivePlayer() {
  if (activePlayer) {
    try {
      activePlayer.pause();
      activePlayer.remove();
    } catch {
      // Ignore already released native/web handles
    }
    activePlayer = null;
    activeAssetKey = null;
  }
}

export async function playTrackAudio(track: AudioTrack, loop = true): Promise<boolean> {
  const store = useAudioStore.getState();
  store.setCurrentTrack(track);
  store.setIsLooping(loop);

  if (!track.assetKey || store.isMuted) {
    disposeActivePlayer();
    store.setIsPlaying(false);
    return false;
  }

  try {
    if (activeAssetKey !== track.assetKey || !activePlayer) {
      disposeActivePlayer();
      activePlayer = createAudioPlayer(AUDIO_SOURCES[track.assetKey]);
      activeAssetKey = track.assetKey;
    }
    activePlayer.loop = loop;
    activePlayer.volume = track.assetKey === 'tanpura' ? 0.52 : 0.72;
    activePlayer.play();
    store.setIsPlaying(true);
    return true;
  } catch {
    // Web browsers may block autoplay prior to user gesture — fail gracefully!
    store.setIsPlaying(false);
    return false;
  }
}

export function pauseTrackAudio(): void {
  if (activePlayer) {
    try {
      activePlayer.pause();
    } catch {
      // Ignore
    }
  }
  useAudioStore.getState().setIsPlaying(false);
}

export function stopTrackAudio(): void {
  disposeActivePlayer();
  const store = useAudioStore.getState();
  store.setIsPlaying(false);
  store.setCurrentTrack(null);
}

export function toggleMuteAudio(nextMuted: boolean): void {
  useAudioStore.getState().setMuted(nextMuted);
  if (activePlayer) {
    try {
      activePlayer.volume = nextMuted ? 0 : 0.55;
      if (nextMuted) activePlayer.pause();
    } catch {
      // Ignore
    }
  }
  if (nextMuted) {
    useAudioStore.getState().setIsPlaying(false);
  }
}

export function playTempleBellChime(respectEnabled = true): void {
  if (respectEnabled && useAudioStore.getState().isMuted) return;
  try {
    if (!bellPlayer) {
      bellPlayer = createAudioPlayer(AUDIO_SOURCES.bell);
    }
    bellPlayer.seekTo(0);
    bellPlayer.volume = 0.65;
    bellPlayer.play();
  } catch {
    // Gracefully ignore blocked autoplay on web
  }
}

export function playIntroAmbientSound(soundEnabled: boolean): void {
  if (!soundEnabled) return;
  playTempleBellChime(false);
  try {
    if (!activePlayer || activeAssetKey !== 'tanpura') {
      disposeActivePlayer();
      activePlayer = createAudioPlayer(AUDIO_SOURCES.tanpura);
      activeAssetKey = 'tanpura';
    }
    activePlayer.loop = true;
    activePlayer.volume = 0.36;
    activePlayer.play();
  } catch {
    // Web autoplay policy may require first tap — never crash
  }
}

export function stopIntroAmbientSound(): void {
  if (activeAssetKey === 'tanpura') {
    disposeActivePlayer();
  }
}
