import React, { type ComponentRef, useRef, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { usePuranahTheme } from '@/hooks/usePuranahTheme';
import { getActiveAIProvider } from '@/services/ai/providers';
import { useCompanionStore } from '@/store/useCompanionStore';
import { usePreferencesStore } from '@/store/usePreferencesStore';
import { BRAND_COLORS, FONT_FAMILIES } from '@/theme';

const SUGGESTIONS = [
  'What does Karma Yoga teach about exam stress?',
  'Meaning of Ekaṁ sad viprā bahudhā vadanti',
  'Tell me about Samudra Manthan',
  'Who is Lord Shiva?',
  'Universal peace prayer (Shanti Mantra)',
];

let messageCounter = 0;
function createMessageId(prefix: 'u' | 'a'): string {
  messageCounter += 1;
  return `${prefix}-${Date.now()}-${messageCounter}`;
}

export default function CompanionScreen() {
  const theme = usePuranahTheme();
  const router = useRouter();
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const [input, setInput] = useState('');

  const { messages, isGenerating, addMessage, setGenerating, clearConversation } =
    useCompanionStore();
  const audienceMode = usePreferencesStore((s) => s.audienceMode);
  const provider = getActiveAIProvider();

  const sendPrompt = async (textToSend?: string) => {
    const prompt = (textToSend ?? input).trim();
    if (!prompt || isGenerating) return;
    setInput('');

    addMessage({
      id: createMessageId('u'),
      role: 'user',
      content: prompt,
      createdAt: new Date().toISOString(),
    });
    setGenerating(true);
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 80);

    try {
      const reply = await provider.sendMessage({
        prompt,
        history: messages,
        audienceMode,
      });
      addMessage({
        id: createMessageId('a'),
        role: 'assistant',
        content: reply.content,
        citations: reply.citations,
        providerUsed: reply.providerUsed,
        isDemo: reply.isDemo,
        createdAt: new Date().toISOString(),
      });
    } finally {
      setGenerating(false);
      setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 120);
    }
  };

  return (
    <SafeAreaView style={[styles.root, { backgroundColor: theme.colors.background }]} edges={['top']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: theme.colors.surfaceBorder }]}>
          <Pressable onPress={() => router.back()} hitSlop={10} accessibilityLabel="Back">
            <Ionicons name="arrow-back" size={22} color={theme.colors.textPrimary} />
          </Pressable>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: theme.colors.textPrimary }]}>
              Acharya AI Companion
            </Text>
            <Text style={[styles.sub, { color: theme.colors.gold }]} numberOfLines={1}>
              {provider.label}
            </Text>
          </View>
          <Pressable
            onPress={clearConversation}
            hitSlop={10}
            accessibilityLabel="Clear chat history"
          >
            <Ionicons name="trash-outline" size={20} color={theme.colors.textMuted} />
          </Pressable>
        </View>

        {/* Transparent Mode Banner */}
        <View style={[styles.modeBar, { backgroundColor: theme.colors.badgeBackground }]}>
          <Ionicons name="shield-checkmark-outline" size={14} color={theme.colors.gold} />
          <Text style={[styles.modeText, { color: theme.colors.textSecondary }]}>
            {provider.id === 'demo'
              ? 'Demo Mode: answers locally from bundled scriptures (no secret keys in app).'
              : `Connected via ${provider.label} (keys kept server-side).`}
          </Text>
        </View>

        {/* Messages */}
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.messages}
          showsVerticalScrollIndicator={false}
        >
          {messages.map((m) => {
            const isUser = m.role === 'user';
            return (
              <View
                key={m.id}
                style={[
                  styles.bubble,
                  isUser
                    ? styles.userBubble
                    : [
                        styles.aiBubble,
                        {
                          backgroundColor: theme.colors.surface,
                          borderColor: theme.colors.surfaceBorder,
                        },
                      ],
                ]}
              >
                <Text
                  style={[
                    styles.bubbleText,
                    { color: isUser ? BRAND_COLORS.maroonObsidian : theme.colors.textPrimary },
                  ]}
                >
                  {m.content}
                </Text>

                {m.citations && m.citations.length > 0 && (
                  <View style={styles.citeRow}>
                    {m.citations.map((c) => (
                      <Pressable
                        key={`${m.id}-${c.label}`}
                        onPress={() => router.push(`/scripture/${c.scriptureId}`)}
                        style={styles.citePill}
                      >
                        <Ionicons name="book-outline" size={12} color={BRAND_COLORS.templeGold} />
                        <Text style={styles.citeText}>{c.label}</Text>
                      </Pressable>
                    ))}
                  </View>
                )}
              </View>
            );
          })}

          {isGenerating && (
            <View style={[styles.loadingBubble, { backgroundColor: theme.colors.surface }]}>
              <ActivityIndicator size="small" color={BRAND_COLORS.templeGold} />
              <Text style={[styles.loadingText, { color: theme.colors.textMuted }]}>
                Consulting scriptures...
              </Text>
            </View>
          )}
        </ScrollView>

        {/* Suggested Prompts */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.suggRow}
          contentContainerStyle={styles.suggContent}
        >
          {SUGGESTIONS.map((s) => (
            <Pressable
              key={s}
              onPress={() => sendPrompt(s)}
              style={[
                styles.suggChip,
                { backgroundColor: theme.colors.surface, borderColor: theme.colors.surfaceBorder },
              ]}
            >
              <Text style={[styles.suggText, { color: theme.colors.textSecondary }]}>{s}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Composer */}
        <View
          style={[
            styles.composer,
            { backgroundColor: theme.colors.headerBackground, borderTopColor: theme.colors.surfaceBorder },
          ]}
        >
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask about a verse, deity, story, or Sanskrit term..."
            placeholderTextColor={theme.colors.textMuted}
            onSubmitEditing={() => sendPrompt()}
            returnKeyType="send"
            style={[
              styles.input,
              {
                color: theme.colors.textPrimary,
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.surfaceBorder,
              },
            ]}
          />
          <Pressable
            onPress={() => sendPrompt()}
            disabled={isGenerating || !input.trim()}
            accessibilityLabel="Send question"
            style={[
              styles.sendBtn,
              (!input.trim() || isGenerating) && { opacity: 0.45 },
            ]}
          >
            <Ionicons name="send" size={18} color={BRAND_COLORS.maroonObsidian} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  flex: { flex: 1 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  title: { fontFamily: FONT_FAMILIES.sansBold, fontSize: 17 },
  sub: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 11.5 },
  modeBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  modeText: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 11.5, flex: 1 },
  messages: { padding: 16, gap: 12, paddingBottom: 16 },
  bubble: {
    maxWidth: '88%',
    borderRadius: 18,
    padding: 14,
    gap: 8,
  },
  userBubble: {
    alignSelf: 'flex-end',
    backgroundColor: BRAND_COLORS.templeGold,
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderBottomLeftRadius: 4,
  },
  bubbleText: { fontFamily: FONT_FAMILIES.sansRegular, fontSize: 14, lineHeight: 21 },
  citeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  citePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(213,164,65,0.42)',
    backgroundColor: 'rgba(213,164,65,0.12)',
  },
  citeText: { fontFamily: FONT_FAMILIES.sansSemiBold, fontSize: 11, color: BRAND_COLORS.templeGold },
  loadingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    alignSelf: 'flex-start',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 16,
  },
  loadingText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12.5 },
  suggRow: { maxHeight: 44 },
  suggContent: { paddingHorizontal: 14, gap: 8, alignItems: 'center' },
  suggChip: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 999,
    borderWidth: 1,
  },
  suggText: { fontFamily: FONT_FAMILIES.sansMedium, fontSize: 12 },
  composer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderRadius: 22,
    borderWidth: 1,
    paddingHorizontal: 16,
    fontFamily: FONT_FAMILIES.sansRegular,
    fontSize: 14,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: BRAND_COLORS.templeGold,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
