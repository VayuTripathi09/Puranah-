import AsyncStorage from '@react-native-async-storage/async-storage';
import type { DownloadRecord } from '@/types/models';

const DOWNLOAD_REGISTRY_KEY = 'puranah-download-registry-v1';

/**
 * Offline storage foundation (Stage 1).
 *
 * Uses AsyncStorage for lightweight metadata & download state tracking.
 * Structured relational offline caching (expo-sqlite) and real binary file
 * downloads (expo-file-system) will be completed in Stage 11.
 *
 * Honesty policy: Never report a record as available offline unless
 * `record.status === 'downloaded'`.
 */
export async function getDownloadRegistry(): Promise<DownloadRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(DOWNLOAD_REGISTRY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as DownloadRecord[]) : [];
  } catch {
    return [];
  }
}

export async function saveDownloadRegistry(records: DownloadRecord[]): Promise<void> {
  await AsyncStorage.setItem(DOWNLOAD_REGISTRY_KEY, JSON.stringify(records));
}

export function isRecordAvailableOffline(record: DownloadRecord | undefined): boolean {
  return Boolean(record && record.status === 'downloaded' && record.localUri);
}
