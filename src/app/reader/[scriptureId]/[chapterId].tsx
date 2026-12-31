import React, { useEffect, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SacredDivider } from '@/components/brand/SacredOrnament';
import { SacredButton } from '@/components/ui/SacredButton';
import { getScriptureById } from '@/data/scriptures';
import { playTempleBellChime } from '@/services/audio/engine';
import { useLibraryStore } from '@/store/useLibraryStore';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import type { Verse } from '@/types/models';
import { triggerHaptic } from '@/utils/haptics';

/**
 * Premium Warm Ivory / Deep Maroon Manuscript Scripture Reader.
 * Supports independent toggles for Sanskrit, IAST transliteration, English, and Hindi,
 * font sizing, word-by-word glossary, bookmarking, and persistent personal notes.
 */
export default function ScriptureReaderScreen() {
  const { scriptureId, chapterId } = useLocalSearchParams<{
    scriptureId: string;
    chapterId: string;
  }>();
  const router = useRouter();

  const scripture = getScriptureById(scriptureId ?? '');
  const chapterIndex =
    scripture?.chapters.findIndex((c) => c.id === chapterId) ?? -1;
  const chapter =
    chapterIndex >= 0 ? scripture?.chapters[chapterIndex] : scripture?.chapters[0];

  const {
    showSanskrit,
    showTransliteration,
    showEnglish,
    showHindi,
    readerFontScale,
    readerIvoryPaper,
    toggleReaderLayer,
    setReaderFontScale,
    setReaderIvoryPaper,
  } = usePreferencesStore();

  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const toggleBookmark = useLibraryStore((s) => s.toggleBookmark);
  const notes = useLibraryStore((s) => s.notes);
  const saveNote = useLibraryStore((s) => s.saveNote);
  const recordProgress = useLibraryStore((s) => s.recordProgress);
  const addXp = useLibraryStore((s) => s.addXp);

  const [controlsOpen, setControlsOpen] = useState(false);
  const [noteTarget, setNoteTarget] = useState<Verse | null>(null);
  const [noteDraft, setNoteDraft] = useState('');

  useEffect(() => {
    if (scripture && chapter && chapter.verses[0]) {
      const pct = Math.round(((chapterIndex + 1) / Math.max(1, scripture.chapters.length)) * 100);
      recordProgress({
        scriptureId: scripture.id,
        chapterId: chapter.id,
        lastVerseId: chapter.verses[0].id,
        percentComplete: pct,
      });
    }
  }, [scripture, chapter, chapterIndex, recordProgress]);

  if (!scripture || !chapter) {
    return (
      <SafeAreaView style={styles.fallback}>
        <Text style={{ color: BRAND_COLORS.warmIvory, fontFamily: FONT_FAMILIES.sansBold }}>
          Chapter not found
        </Text>
        <SacredButton label="Go Back" onPress={() => router.back()} />
      </SafeAreaView>
    );
  }

  const bg = readerIvoryPaper ? BRAND_COLORS.warmIvory : BRAND_COLORS.maroonObsidian;
  const surface = readerIvoryPaper ? BRAND_COLORS.cream : '#361320';
  const fg = readerIvoryPaper ? BRAND_COLORS.darkBrown : BRAND_COLORS.warmIvory;
  const muted = readerIvoryPaper ? '#7A5442' : BRAND_COLORS.mutedGold;
  const gold = readerIvoryPaper ? BRAND_COLORS.antiqueGold : BRAND_COLORS.templeGold;
  const border = readerIvoryPaper ? 'rgba(184,134,54,0.34)' : 'rgba(213,164,65,0.28)';

  const openNoteEditor = (v: Verse) => {
    const existing = notes.find((n) => n.verseId === v.id);
    setNoteDraft(existing?.content ?? '');
    setNoteTarget(v);
  };

  const handleSaveNote = () => {
    if (!noteTarget || !noteDraft.trim()) {
      setNoteTarget(null);
      return;
    }
    saveNote({
      id: `note-${noteTarget.id}`,
      scriptureId: scripture.id,
      chapterId: chapter.id,
      verseId: noteTarget.id,
      verseNumber: noteTarget.number,
      content: noteDraft.trim(),
    });
    triggerHaptic('success');
    setNoteTarget(null);
  };

  const nextChapter =
    chapterIndex >= 0 && chapterIndex < scripture.chapters.length - 1
      ? scripture.chapters[chapterIndex + 1]
      : null;

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: bg }]} edges={['top']}>
      {/* Reader Header */}
      <View style={[styles.header, { borderBottomColor: border }]}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={22} color={fg} />
        </Pressable>
        <View style={styles.headerCenter}>
          <Text style={[styles.headerTitle, { color: fg }]} numberOfLines={1}>
            {scripture.title} · Ch. {chapter.number}
          </Text>
          <Text style={[styles.headerSub, { color: gold }]} numberOfLines={1}>
            {chapter.sanskritTitle} — {chapter.title}
          </Text>
        </View>
        <Pressable
          onPress={() => setControlsOpen(!controlsOpen)}
          style={[styles.aaBtn, { borderColor: border }]}
          accessibilityLabel="Display and language settings"
        >
          <Text style={[styles.aaText, { color: gold }]}>अ / Aa</Text>
        </Pressable>
      </View>

      {/* Collapsible Language / Typography Controls */}
      {controlsOpen && (
        <View style={[styles.controlsPanel, { backgroundColor: surface, borderBottomColor: border }]}>
          <View style={styles.toggleRow}>
            {(
              [
                ['showSanskrit', 'Sanskrit'],
                ['showTransliteration', 'IAST'],
                ['showEnglish', 'English'],
                ['showHindi', 'हिन्दी'],
              ] as const
            ).map(([key, label]) => {
              const active =
                key === 'showSanskrit'
                  ? showSanskrit
                  : key === 'showTransliteration'
                    ? showTransliteration
                    : key === 'showEnglish'
                      ? showEnglish
                      : showHindi;
              return (
                <Pressable
                  key={key}
                  onPress={() => toggleReaderLayer(key)}
                  style={[
                    styles.layerChip,
                    {
                      backgroundColor: active ? BRAND_COLORS.vermilion : 'transparent',
                      borderColor: active ? BRAND_COLORS.vermilion : border,
                    },
                  ]}
                >
                  <Text style={[styles.layerText, { color: active ? '#FFF9EE' : fg }]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.fontRow}>
            <Pressable
              onPress={() => setReaderIvoryPaper(!readerIvoryPaper)}
              style={[styles.paperBtn, { borderColor: border }]}
            >
              <Ionicons
                name={readerIvoryPaper ? 'moon-outline' : 'sunny-outline'}
                size={15}
                color={gold}
              />
              <Text style={[styles.paperText, { color: fg }]}>
                {readerIvoryPaper ? 'Night Maroon' : 'Warm Ivory'}
              </Text>
            </Pressable>

            <View style={styles.zoomBtns}>
              <Pressable
                onPress={() => setReaderFontScale(readerFontScale - 0.1)}
                style={[styles.zoomBtn, { borderColor: border }]}
                accessibilityLabel="Decrease font size"
              >
                <Text style={[styles.zoomText, { color: fg }]}>A-</Text>
              </Pressable>
              <Text style={[styles.zoomVal, { color: muted }]}>
                {Math.round(readerFontScale * 100)}%
              </Text>
              <Pressable
                onPress={() => setReaderFontScale(readerFontScale + 0.1)}
                style={[styles.zoomBtn, { borderColor: border }]}
                accessibilityLabel="Increase font size"
              >
                <Text style={[styles.zoomText, { color: fg }]}>A+</Text>
              </Pressable>
            </View>
          </View>
        </View>
      )}

      {/* Verses Scroll */}
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Text style={[styles.summary, { color: muted }]}>{chapter.summary}</Text>

        {chapter.verses.map((v) => {
          const bmId = `verse-${v.id}`;
          const isSaved = bookmarks.some((b) => b.id === bmId);
          const verseNote = notes.find((n) => n.verseId === v.id);

          return (
            <View
              key={v.id}
              style={[
                styles.verseCard,
                { backgroundColor: surface, borderColor: border },
              ]}
            >
              <View style={styles.verseHeader}>
                <View style={styles.verseNumBadge}>
                  <Text style={styles.verseNumText}>Verse {v.number}</Text>
                </View>
                <View style={styles.verseActions}>
                  <Pressable
                    hitSlop={8}
                    onPress={() => {
                      triggerHaptic('light');
                      playTempleBellChime(true);
                    }}
                    accessibilityLabel={`Chime for verse ${v.number}`}
                  >
                    <Ionicons name="notifications-outline" size={18} color={gold} />
                  </Pressable>
                  <Pressable
                    hitSlop={8}
                    onPress={() => openNoteEditor(v)}
                    accessibilityLabel={`Add note to verse ${v.number}`}
                  >
                    <Ionicons
                      name={verseNote ? 'create' : 'create-outline'}
                      size={18}
                      color={gold}
                    />
                  </Pressable>
                  <Pressable
                    hitSlop={8}
                    onPress={() => {
                      triggerHaptic('light');
                      toggleBookmark({
                        id: bmId,
                        kind: 'verse',
                        refId: v.id,
                        scriptureId: scripture.id,
                        chapterId: chapter.id,
                        title: `${scripture.title} ${v.number}`,
                        subtitle: chapter.title,
                        snippet: v.sanskrit.split('\n')[0],
                      });
                    }}
                    accessibilityLabel={`Bookmark verse ${v.number}`}
                  >
                    <Ionicons
                      name={isSaved ? 'bookmark' : 'bookmark-outline'}
                      size={18}
                      color={gold}
                    />
                  </Pressable>
                </View>
              </View>

              {showSanskrit && (
                <Text
                  style={[
                    styles.sanskrit,
                    {
                      color: fg,
                      fontSize: 20 * readerFontScale,
                      lineHeight: 34 * readerFontScale,
                    },
                  ]}
                >
                  {v.sanskrit}
                </Text>
              )}

              {showTransliteration && (
                <Text
                  style={[
                    styles.iast,
                    {
                      color: muted,
                      fontSize: 13.5 * readerFontScale,
                      lineHeight: 21 * readerFontScale,
                    },
                  ]}
                >
                  {v.transliteration}
                </Text>
              )}

              {(showEnglish || showHindi) && (
                <SacredDivider color={gold} opacity={0.4} />
              )}

              {showEnglish && (
                <Text
                  style={[
                    styles.english,
                    {
                      color: fg,
                      fontSize: 14.5 * readerFontScale,
                      lineHeight: 23 * readerFontScale,
                    },
                  ]}
                >
                  {v.english}
                </Text>
              )}

              {showHindi && (
                <Text
                  style={[
                    styles.hindi,
                    {
                      color: muted,
                      fontSize: 14 * readerFontScale,
                      lineHeight: 23 * readerFontScale,
                    },
                  ]}
                >
                  {v.hindi}
                </Text>
              )}

              <View
                style={[
                  styles.commentaryBox,
                  {
                    backgroundColor: readerIvoryPaper
                      ? 'rgba(213,164,65,0.12)'
                      : 'rgba(213,164,65,0.08)',
                  },
                ]}
              >
                <Text style={[styles.commentaryLabel, { color: gold }]}>REFLECTION</Text>
                <Text style={[styles.commentaryText, { color: fg }]}>{v.commentary}</Text>
              </View>

              {v.glossary && v.glossary.length > 0 && (
                <View style={styles.glossaryWrap}>
                  {v.glossary.map((g) => (
                    <View key={g.term} style={[styles.glossChip, { borderColor: border }]}>
                      <Text style={[styles.glossDeva, { color: gold }]}>{g.devanagari}</Text>
                      <Text style={[styles.glossMean, { color: muted }]}>
                        {g.term}: {g.meaning}
                      </Text>
                    </View>
                  ))}
                </View>
              )}

              {verseNote && (
                <View style={styles.notePreview}>
                  <Ionicons name="journal-outline" size={14} color={BRAND_COLORS.vermilion} />
                  <Text style={[styles.notePreviewText, { color: fg }]}>
                    {verseNote.content}
                  </Text>
                </View>
              )}
            </View>
          );
        })}

        <View style={styles.bottomNav}>
          {nextChapter ? (
            <SacredButton
              label={`Next: Ch. ${nextChapter.number} — ${nextChapter.title}`}
              icon="arrow-forward"
              onPress={() => {
                addXp(20);
                router.replace(`/reader/${scripture.id}/${nextChapter.id}`);
              }}
            />
          ) : (
            <SacredButton
              label="Complete Chapter (+20 XP)"
              icon="checkmark-circle"
              variant="vermilion"
              onPress={() => {
                addXp(20);
                triggerHaptic('success');
                router.back();
              }}
            />
          )}
        </View>
      </ScrollView>

      {/* Personal Note Modal */}
      <Modal
        visible={Boolean(noteTarget)}
        transparent
        animationType="fade"
        onRequestClose={() => setNoteTarget(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              Personal Note · Verse {noteTarget?.number}
            </Text>
            <TextInput
              value={noteDraft}
              onChangeText={setNoteDraft}
              multiline
              placeholder="Write your reflection or takeaway..."
              placeholderTextColor="#B89A82"
              style={styles.modalInput}
            />
            <View style={styles.modalBtns}>
              <SacredButton
                label="Cancel"
                variant="outline"
                onPress={() => setNoteTarget(null)}
                style={{ flex: 1 }}
              />
              <SacredButton
                label="Save Note"
                onPress={handleSaveNote}
                style={{ flex: 1 }}
              />
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  fallback: {
    flex: 1,
    backgroundColor: BRAND_COLORS.deepMaroon,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerCenter: { flex: 1 },
  headerTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 15 },
  headerSub: { fontFamily: FONT_FAMILIES.devanagariMedium, fontSize: 11.5 },
  aaBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  aaText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  controlsPanel: { padding: 14, gap: 10, borderBottomWidth: 1 },
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  layerChip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 999, borderWidth: 1 },
  layerText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  fontRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  paperBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  paperText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  zoomBtns: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  zoomBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  zoomText: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 12 },
  zoomVal: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12, minWidth: 38, textAlign: 'center' },
  scroll: { padding: 16, gap: 16, paddingBottom: 36 },
  summary: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 13.5, lineHeight: 20, textAlign: 'center' },
  verseCard: { borderRadius: 20, padding: 18, borderWidth: 1, gap: 10 },
  verseHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  verseNumBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    backgroundColor: BRAND_COLORS.vermilion,
  },
  verseNumText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 11, color: BRAND_COLORS.cream },
  verseActions: { flexDirection: 'row', gap: 14 },
  sanskrit: { fontFamily: FONT_FAMILIES.sanskritSemiBold, textAlign: 'center' },
  iast: { fontFamily: FONT_FAMILIES.sansMedium, fontStyle: 'italic', textAlign: 'center' },
  english: { fontFamily: FONT_FAMILIES.sansRegular },
  hindi: { fontFamily: FONT_FAMILIES.devanagariRegular },
  commentaryBox: { borderRadius: 12, padding: 12, gap: 4 },
  commentaryLabel: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10, letterSpacing: 1 },
  commentaryText: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 13, lineHeight: 19 },
  glossaryWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  glossChip: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 10,
    borderWidth: 1,
  },
  glossDeva: { fontFamily: FONT_FAMILIES.sanskritSemiBold, fontSize: 12 },
  glossMean: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11 },
  notePreview: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingTop: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(184,134,54,0.3)',
  },
  notePreviewText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12.5, flex: 1 },
  bottomNav: { marginTop: 6 },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(20,6,11,0.78)',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  modalCard: {
    width: '100%',
    maxWidth: 420,
    backgroundColor: BRAND_COLORS.deepMaroon,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: BRAND_COLORS.templeGold,
    gap: 12,
  },
  modalTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 17, color: BRAND_COLORS.warmIvory },
  modalInput: {
    minHeight: 110,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.4)',
    padding: 12,
    color: BRAND_COLORS.warmIvory,
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 14,
    textAlignVertical: 'top',
  },
  modalBtns: { flexDirection: 'row', gap: 10 },
});
