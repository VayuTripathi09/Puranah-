import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

export default function BookmarksScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const [tab, setTab] = useState<'bookmarks' | 'notes'>('bookmarks');

  const bookmarks = useLibraryStore((s) => s.bookmarks);
  const removeBookmark = useLibraryStore((s) => s.removeBookmark);
  const notes = useLibraryStore((s) => s.notes);
  const deleteNote = useLibraryStore((s) => s.deleteNote);

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={22} color={theme.colors.textPrimary} />
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Saved & Notes</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.tabs}>
        <Pressable
          onPress={() => setTab('bookmarks')}
          style={[
            styles.tabBtn,
            tab === 'bookmarks' && { backgroundColor: theme.colors.gold },
            { borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text
            style={[
              styles.tabText,
              {
                color:
                  tab === 'bookmarks' ? BRAND_COLORS.maroonObsidian : theme.colors.textSecondary,
              },
            ]}
          >
            Bookmarks ({bookmarks.length})
          </Text>
        </Pressable>
        <Pressable
          onPress={() => setTab('notes')}
          style={[
            styles.tabBtn,
            tab === 'notes' && { backgroundColor: theme.colors.gold },
            { borderColor: theme.colors.surfaceBorder },
          ]}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: tab === 'notes' ? BRAND_COLORS.maroonObsidian : theme.colors.textSecondary,
              },
            ]}
          >
            Notes ({notes.length})
          </Text>
        </Pressable>
      </View>

      <ScrollView contentContainerStyle={styles.list} showsVerticalScrollIndicator={false}>
        {tab === 'bookmarks' ? (
          bookmarks.length === 0 ? (
            <View style={styles.empty}>
              <Ionicons name="bookmark-outline" size={38} color={theme.colors.textMuted} />
              <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
                No bookmarks saved yet. Tap any bookmark icon while reading!
              </Text>
            </View>
          ) : (
            bookmarks.map((bm) => (
              <View
                key={bm.id}
                style={[
                  styles.card,
                  { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
                ]}
              >
                <Pressable
                  style={{ flex: 1, gap: 3 }}
                  onPress={() => {
                    if (bm.kind === 'verse' && bm.scriptureId && bm.chapterId) {
                      router.push(`/reader/${bm.scriptureId}/${bm.chapterId}`);
                    } else if (bm.kind === 'scripture') {
                      router.push(`/scripture/${bm.refId}`);
                    } else if (bm.kind === 'story') {
                      router.push(`/story/${bm.refId}`);
                    } else if (bm.kind === 'character') {
                      router.push(`/character/${bm.refId}`);
                    }
                  }}
                >
                  <Text style={[styles.kind, { color: theme.colors.gold }]}>
                    {bm.kind.toUpperCase()}
                  </Text>
                  <Text style={[styles.cardTitle, { color: theme.colors.textPrimary }]}>
                    {bm.title}
                  </Text>
                  <Text style={[styles.cardSub, { color: theme.colors.textMuted }]}>
                    {bm.subtitle}
                  </Text>
                  {bm.snippet && (
                    <Text style={[styles.snippet, { color: theme.colors.textSecondary }]}>
                      {bm.snippet}
                    </Text>
                  )}
                </Pressable>
                <Pressable onPress={() => removeBookmark(bm.id)} hitSlop={8}>
                  <Ionicons name="trash-outline" size={18} color={theme.colors.textMuted} />
                </Pressable>
              </View>
            ))
          )
        ) : notes.length === 0 ? (
          <View style={styles.empty}>
            <Ionicons name="create-outline" size={38} color={theme.colors.textMuted} />
            <Text style={[styles.emptyText, { color: theme.colors.textMuted }]}>
              No personal notes yet. Open any verse in the reader to write a reflection.
            </Text>
          </View>
        ) : (
          notes.map((n) => (
            <View
              key={n.id}
              style={[
                styles.card,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
              ]}
            >
              <Pressable
                style={{ flex: 1, gap: 4 }}
                onPress={() => router.push(`/reader/${n.scriptureId}/${n.chapterId}`)}
              >
                <Text style={[styles.kind, { color: theme.colors.gold }]}>
                  {n.scriptureId.replace('-', ' ').toUpperCase()} · VERSE {n.verseNumber}
                </Text>
                <Text style={[styles.noteBody, { color: theme.colors.textPrimary }]}>
                  {n.content}
                </Text>
              </Pressable>
              <Pressable onPress={() => deleteNote(n.id)} hitSlop={8}>
                <Ionicons name="trash-outline" size={18} color={theme.colors.textMuted} />
              </Pressable>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  title: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 19 },
  tabs: { flexDirection: 'row', gap: 10, paddingHorizontal: 16, marginBottom: 8 },
  tabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 999,
    borderWidth: 1,
    alignItems: 'center',
  },
  tabText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 13 },
  list: { padding: 16, gap: 12, paddingBottom: 32 },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1,
  },
  kind: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 10, letterSpacing: 0.8 },
  cardTitle: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 15.5 },
  cardSub: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 12 },
  snippet: { fontFamily: FONT_FAMILIES.sanskritRegular, fontSize: 13.5, marginTop: 2 },
  noteBody: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 14, lineHeight: 20 },
  empty: { alignItems: 'center', paddingVertical: 60, gap: 12, paddingHorizontal: 24 },
  emptyText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 14, textAlign: 'center' },
});
