/**
 * Video playback contract boundary for Stage 6 (Audio and Video).
 *
 * Intentionally contains no fabricated media URLs or placeholder streams.
 * Licensed video sources and `expo-video` player integration will be wired in Stage 6.
 */

export interface VideoSubtitleTrack {
  languageCode: string;
  label: string;
  uri: string;
}

export interface VideoEpisodeAsset {
  id: string;
  seriesId: string;
  episodeNumber: number;
  title: string;
  durationSeconds: number;
  streamUri: string | null;
  posterUri: string | null;
  subtitles: VideoSubtitleTrack[];
  licenseAttribution: string;
  sourceScriptureId?: string;
  characterIds: string[];
}

export function isVideoEpisodePlayable(asset: VideoEpisodeAsset): boolean {
  return Boolean(asset.streamUri && asset.streamUri.startsWith('http'));
}
