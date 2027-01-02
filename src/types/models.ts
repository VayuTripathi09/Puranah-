/**
 * Strict domain models for the PURANAH digital ecosystem.
 */

export type ScriptureCategory = 'Vedas' | 'Puranas' | 'Itihasa' | 'Gita & Philosophy' | 'Upanishads';

export interface GlossaryEntry {
  term: string;
  devanagari: string;
  meaning: string;
}

export interface Verse {
  id: string;
  number: string; // e.g., "2.47"
  sanskrit: string;
  transliteration: string;
  english: string;
  hindi: string;
  commentary: string;
  glossary?: GlossaryEntry[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  sanskritTitle: string;
  summary: string;
  readingMinutes: number;
  verses: Verse[];
}

export interface Scripture {
  id: string;
  title: string;
  sanskritTitle: string;
  category: ScriptureCategory;
  subtitle: string;
  description: string;
  tradition: string;
  eraNote: string;
  accentColor: string;
  coverSecondary: string;
  totalChaptersCount: number;
  featuredInIntro: boolean;
  tags: string[];
  estimatedMinutes: number;
  chapters: Chapter[];
}

export interface StoryScene {
  id: string;
  sceneNumber: number;
  title: string;
  narration: string;
  sanskritQuote?: string;
  quoteMeaning?: string;
  backdropStart: string;
  backdropEnd: string;
  accentColor: string;
  characterIds: string[];
  reflectionPrompt?: string;
  choices?: {
    label: string;
    insight: string;
  }[];
}

export interface Story {
  id: string;
  title: string;
  sanskritTitle: string;
  sourceScriptureId: string;
  sourceLabel: string;
  ageGroup: 'All Ages' | 'Young Explorers' | 'Students & Families';
  durationMinutes: number;
  summary: string;
  coverStart: string;
  coverEnd: string;
  accentColor: string;
  featured: boolean;
  scenes: StoryScene[];
  quizQuestionIds: string[];
}

export type CharacterGroup =
  | 'Trimurti'
  | 'Dashavatara'
  | 'Devi'
  | 'Ramayana'
  | 'Mahabharata'
  | 'Sages';

export interface CharacterProfile {
  id: string;
  name: string;
  sanskritName: string;
  epithet: string;
  group: CharacterGroup;
  summary: string;
  teachings: string;
  attributes: string[];
  symbols: string[];
  lineage: { label: string; value: string }[];
  relatedCharacterIds: string[];
  scriptureIds: string[];
  primaryVerseRef?: { scriptureId: string; chapterId: string; verseNumber: string; label: string };
  accentColor: string;
  secondaryColor: string;
  iconGlyph: string;
}

export type AudioVerificationStatus =
  | 'original-instrumental'
  | 'awaiting-reviewed-recording'
  | 'verified-recording';

export interface AudioTrack {
  id: string;
  title: string;
  sanskritTitle: string;
  subtitle: string;
  category: 'Opening Mantra' | 'Ambient Drone' | 'Temple Bell' | 'Devotional Guide';
  durationSeconds: number;
  assetKey: 'tanpura' | 'bell' | null;
  mantraText?: string;
  transliteration?: string;
  meaning?: string;
  status: AudioVerificationStatus;
  sourceAttribution: string;
  pronunciationNote?: string;
  accentColor: string;
}

export interface QuizQuestion {
  id: string;
  category: ScriptureCategory | 'Mythology' | 'Sanskrit';
  difficulty: 'Beginner' | 'Intermediate' | 'Scholar';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceCitation: string;
  scriptureId?: string;
}

export type AudienceMode = 'explorer' | 'student' | 'family' | 'scholar';

export interface ReadingProgress {
  scriptureId: string;
  chapterId: string;
  lastVerseId: string;
  percentComplete: number;
  updatedAt: string;
}

export interface BookmarkItem {
  id: string;
  kind: 'verse' | 'story' | 'character' | 'scripture';
  refId: string;
  scriptureId?: string;
  chapterId?: string;
  title: string;
  subtitle: string;
  snippet?: string;
  createdAt: string;
}

export interface PersonalNote {
  id: string;
  scriptureId: string;
  chapterId: string;
  verseId: string;
  verseNumber: string;
  content: string;
  updatedAt: string;
}

export interface SyncQueueItem {
  id: string;
  entity: 'progress' | 'bookmark' | 'note' | 'japa' | 'quiz' | 'preferences';
  action: 'upsert' | 'delete';
  payload: Record<string, unknown>;
  createdAt: string;
  attempts: number;
}

export type AIProviderType = 'demo' | 'supabase-edge' | 'fastapi-proxy' | 'gemini' | 'openai-compatible';

export interface AIMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: { scriptureId: string; label: string; verseNumber?: string }[];
  providerUsed?: AIProviderType;
  createdAt: string;
  isDemo?: boolean;
}

// ---------------------------------------------------------------------------
// Foundation Ecosystem Contracts (Aligned with PURANAH Sections 5, 8, 13–18)
// ---------------------------------------------------------------------------

export type AppEnvironment = 'development' | 'staging' | 'production';

export type SupportedLanguageCode =
  | 'en'
  | 'hi'
  | 'sa'
  | 'bn'
  | 'mr'
  | 'gu'
  | 'ta'
  | 'te'
  | 'kn'
  | 'ml'
  | 'pa';

export type SubscriptionTier = 'free' | 'plus';

export interface ScriptureEditionMeta {
  id: string;
  scriptureId: string;
  editionName: string;
  translator: string;
  language: SupportedLanguageCode;
  licenseNote: string;
  isVerified: boolean;
}

export interface ListeningProgress {
  trackId: string;
  scriptureId?: string;
  chapterId?: string;
  positionSeconds: number;
  durationSeconds: number;
  completed: boolean;
  updatedAt: string;
}

export interface ViewingProgress {
  episodeId: string;
  seriesId?: string;
  scriptureId?: string;
  positionSeconds: number;
  durationSeconds: number;
  completed: boolean;
  updatedAt: string;
}

export interface JournalEntry {
  id: string;
  title: string;
  body: string;
  scriptureId?: string;
  chapterId?: string;
  verseId?: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Playlist {
  id: string;
  name: string;
  description?: string;
  trackIds: string[];
  createdAt: string;
  updatedAt: string;
}

export type DownloadStatus = 'not-downloaded' | 'queued' | 'downloading' | 'downloaded' | 'failed';

export interface DownloadRecord {
  id: string;
  contentKind: 'scripture' | 'audio' | 'illustration';
  contentId: string;
  status: DownloadStatus;
  bytesDownloaded: number;
  totalBytes: number;
  localUri?: string;
  updatedAt: string;
}

export interface ContentReport {
  id: string;
  targetKind: 'verse' | 'translation' | 'character' | 'story' | 'audio' | 'video' | 'ai-response';
  targetId: string;
  reason: 'textual-accuracy' | 'translation' | 'attribution' | 'audio-quality' | 'other';
  details: string;
  createdAt: string;
}
