import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SacredButton } from '@/components/ui/SacredButton';
import { QUIZ_QUESTIONS } from '@/data/quiz';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { useLibraryStore } from '@/store/useLibraryStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';
import { triggerHaptic } from '@/utils/haptics';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Scholar'] as const;

export default function QuizScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const recordQuizAnswer = useLibraryStore((s) => s.recordQuizAnswer);

  const [difficulty, setDifficulty] = useState<(typeof DIFFICULTIES)[number]>('All');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const pool = useMemo(
    () =>
      difficulty === 'All'
        ? QUIZ_QUESTIONS
        : QUIZ_QUESTIONS.filter((q) => q.difficulty === difficulty),
    [difficulty]
  );

  const q = pool[idx];

  const restart = (nextDiff: (typeof DIFFICULTIES)[number] = difficulty) => {
    setDifficulty(nextDiff);
    setIdx(0);
    setPicked(null);
    setScore(0);
    setDone(false);
  };

  const selectOption = (optIdx: number) => {
    if (picked !== null || !q) return;
    setPicked(optIdx);
    const correct = optIdx === q.correctIndex;
    if (correct) {
      setScore((s) => s + 1);
      triggerHaptic('success');
    } else {
      triggerHaptic('medium');
    }
    recordQuizAnswer(correct);
  };

  const next = () => {
    if (idx >= pool.length - 1) {
      setDone(true);
    } else {
      setIdx((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Back">
          <Ionicons name="arrow-back" size={22} color={theme.colors.textPrimary} />
        </Pressable>
        <Text style={[styles.title, { color: theme.colors.textPrimary }]}>Wisdom Quiz</Text>
        <Text style={[styles.scoreBadge, { color: theme.colors.gold }]}>Score {score}</Text>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.diffRow} contentContainerStyle={styles.diffContent}>
        {DIFFICULTIES.map((d) => {
          const active = difficulty === d;
          return (
            <Pressable
              key={d}
              onPress={() => restart(d)}
              style={[
                styles.chip,
                {
                  backgroundColor: active ? theme.colors.gold : theme.colors.surface,
                  borderColor: active ? theme.colors.gold : theme.colors.surfaceBorder,
                },
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  { color: active ? BRAND_COLORS.maroonObsidian : theme.colors.textSecondary },
                ]}
              >
                {d}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <ScrollView contentContainerStyle={styles.body} showsVerticalScrollIndicator={false}>
        {done ? (
          <View
            style={[
              styles.doneCard,
              { backgroundColor: theme.colors.surface, borderColor: BRAND_COLORS.templeGold },
            ]}
          >
            <Ionicons name="trophy" size={52} color={BRAND_COLORS.templeGold} />
            <Text style={[styles.doneTitle, { color: theme.colors.textPrimary }]}>
              Quiz Complete!
            </Text>
            <Text style={[styles.doneScore, { color: theme.colors.gold }]}>
              {score} / {pool.length} Correct
            </Text>
            <Text style={[styles.doneSub, { color: theme.colors.textMuted }]}>
              Every answer strengthens your understanding of sacred texts and earns Wisdom XP.
            </Text>
            <SacredButton label="Play Again" icon="refresh" onPress={() => restart()} style={{ width: '100%' }} />
            <SacredButton label="Return Home" variant="outline" onPress={() => router.replace('/(tabs)')} style={{ width: '100%' }} />
          </View>
        ) : q ? (
          <>
            <Text style={[styles.counter, { color: theme.colors.gold }]}>
              Question {idx + 1} of {pool.length} · {q.category} · {q.difficulty}
            </Text>
            <View
              style={[
                styles.qCard,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
              ]}
            >
              <Text style={[styles.question, { color: theme.colors.textPrimary }]}>
                {q.question}
              </Text>
            </View>

            <View style={styles.options}>
              {q.options.map((opt, optIdx) => {
                const isPicked = picked === optIdx;
                const isCorrect = optIdx === q.correctIndex;
                let borderCol = theme.colors.surfaceBorder;
                let bg = theme.colors.surface;
                if (picked !== null) {
                  if (isCorrect) {
                    borderCol = BRAND_COLORS.success;
                    bg = 'rgba(46,125,79,0.22)';
                  } else if (isPicked) {
                    borderCol = BRAND_COLORS.error;
                    bg = 'rgba(185,28,28,0.22)';
                  }
                }
                return (
                  <Pressable
                    key={opt}
                    onPress={() => selectOption(optIdx)}
                    style={[styles.optBtn, { borderColor: borderCol, backgroundColor: bg }]}
                  >
                    <Text style={[styles.optText, { color: theme.colors.textPrimary }]}>{opt}</Text>
                    {picked !== null && isCorrect && (
                      <Ionicons name="checkmark-circle" size={20} color={BRAND_COLORS.success} />
                    )}
                    {picked !== null && isPicked && !isCorrect && (
                      <Ionicons name="close-circle" size={20} color={BRAND_COLORS.error} />
                    )}
                  </Pressable>
                );
              })}
            </View>

            {picked !== null && (
              <View
                style={[
                  styles.explainBox,
                  { backgroundColor: theme.colors.badgeBackground },
                ]}
              >
                <Text style={[styles.explainKicker, { color: theme.colors.gold }]}>
                  {picked === q.correctIndex ? 'Correct! (+25 XP)' : 'Learn & Reflect (+5 XP)'} · {q.sourceCitation}
                </Text>
                <Text style={[styles.explainText, { color: theme.colors.textPrimary }]}>
                  {q.explanation}
                </Text>
                <SacredButton
                  label={idx >= pool.length - 1 ? 'See Results' : 'Next Question'}
                  icon="arrow-forward"
                  onPress={next}
                  style={{ marginTop: 8 }}
                />
              </View>
            )}
          </>
        ) : null}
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
  scoreBadge: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 14 },
  diffRow: { maxHeight: 44 },
  diffContent: { paddingHorizontal: 16, gap: 8, alignItems: 'center' },
  chip: { paddingHorizontal: 14, paddingVertical: 7, borderRadius: 999, borderWidth: 1 },
  chipText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  body: { padding: 16, gap: 14, paddingBottom: 32 },
  counter: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12, letterSpacing: 0.5 },
  qCard: { borderRadius: 18, padding: 18, borderWidth: 1 },
  question: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 18, lineHeight: 26 },
  options: { gap: 10 },
  optBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 15,
    borderRadius: 14,
    borderWidth: 1.5,
  },
  optText: { flex: 1, fontFamily: FONT_FAMILIES.sansMedium, fontSize: 14.5 },
  explainBox: { borderRadius: 16, padding: 16, gap: 6 },
  explainKicker: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 12 },
  explainText: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 13.5, lineHeight: 20 },
  doneCard: {
    borderRadius: 24,
    padding: 26,
    borderWidth: 1.5,
    alignItems: 'center',
    gap: 10,
    marginTop: 20,
  },
  doneTitle: { fontFamily: FONT_FAMILIES.sansExtraBold, fontSize: 26 },
  doneScore: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 22 },
  doneSub: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 14, textAlign: 'center', marginBottom: 8 },
});
