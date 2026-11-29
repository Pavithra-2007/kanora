import { Link } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { japaneseFoods } from '@/features/culture/food-data';
import { useAppTheme } from '@/theme';

const traditions = [
  ['🛡️', 'Samurai culture', 'Samurai served lords and governments as warriors and officials. Their work and social position changed over the centuries.'],
  ['🕵️', 'Ninja / shinobi', 'Historical records describe scouting and covert work. The familiar all-black costume and superhuman tricks largely come from later theatre and fiction.'],
  ['🎎', 'Geisha traditions', 'Geisha are professional artists trained in music, dance, and conversation. Their traditions vary across cities and generations.'],
  ['🌸', 'Hanami & sakura', 'In spring, people enjoy cherry blossoms together. Blooming dates vary by region.'],
  ['🏮', 'Matsuri', 'Local festivals can honour a shrine, season, or community; each place has its own traditions.'],
  ['👘', 'Kimono & yukata', 'Kimono are traditional garments. Yukata are lighter garments often worn at summer events.'],
  ['🍵', 'Tea ceremony · 茶道', 'Sadō is a mindful way of preparing and sharing matcha, shaped by hospitality and seasonal details.'],
  ['🏠', 'Architecture & homes', 'Wooden frames, tatami, gardens, and sliding screens appear in many traditional buildings, with strong regional variety.'],
  ['🧵', 'Arts & crafts', 'Ceramics, textiles, lacquer, woodblock printing, and other crafts developed in different places and eras.'],
  ['🙇', 'Greetings & bowing', 'A bow may accompany a greeting or thanks. Its depth and duration depend on setting and relationship; it is not one fixed rule.'],
  ['🍚', 'Food etiquette', 'Itadakimasu is often said before a meal and gochisōsama after, as expressions of appreciation.'],
  ['🎋', 'Seasonal celebrations', 'Events like Tanabata and New Year traditions connect community, food, and the changing seasons.'],
] as const;

const phrases = [
  ['いただきます', 'itadakimasu', 'A phrase of thanks before eating'],
  ['ごちそうさまでした', 'gochisōsama deshita', 'Thanks for the meal'],
  ['こんにちは', 'konnichiwa', 'Hello'],
  ['ありがとうございます', 'arigatō gozaimasu', 'Thank you'],
] as const;

export default function CultureScreen() {
  const theme = useAppTheme();

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/explore" asChild><AppButton label="‹  NIHONGO" variant="ghost" size="small" /></Link>
        <AppHeader title="Culture & daily life" subtitle="Traditions and tastes from many places and generations across Japan." />
        <AppCard variant="flat" style={styles.note}>
          <AppText variant="bodySmall" tone={theme.text}>Explore regional traditions as a snapshot, not a rulebook: customs vary between families, places, and occasions.</AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={45}>
        <View style={styles.section}>
          <View style={styles.sectionHeading}><AppText variant="heading2">Food & simple recipes</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>Open a dish to see its ingredients and a beginner-friendly recipe idea.</AppText></View>
          {japaneseFoods.map((food, index) => (
              <AnimatedEntrance key={food.id} delay={index * 25}>
                <Link href={{ pathname: '/culture/food/[slug]', params: { slug: food.id } }} asChild>
                <Pressable accessibilityRole="link" accessibilityLabel={`Open ${food.name} details and recipe`}>
                <AppCard style={styles.foodCard}>
                  <View accessible accessibilityRole="image" accessibilityLabel={`${food.name} illustration`} style={[styles.foodArt, { backgroundColor: food.color }]}>
                    <View style={[styles.foodPlate, { borderColor: theme.surface }]}>
                      <AppText variant="display" accessibilityLabel={food.name}>{food.glyph}</AppText>
                    </View>
                    <AppText variant="caption" tone={theme.primaryDark} style={styles.foodArtLabel}>KANORA · FOOD NOTES</AppText>
                  </View>
                  <View style={styles.foodCopy}>
                    <AppText variant="caption" tone={theme.primaryDark}>{food.japanese} · {food.romaji}</AppText>
                    <AppText variant="heading3">{food.name}</AppText>
                    <AppText variant="bodySmall" tone={theme.secondaryText}>{food.description}</AppText>
                    <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.foodAction}>View ingredients & recipe  ›</AppText>
                  </View>
                </AppCard>
                </Pressable>
                </Link>
              </AnimatedEntrance>
          ))}
          <AppText variant="caption" tone={theme.secondaryText}>Home ideas only. Please ask an adult to help with hot oil, pans, or sharp tools.</AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={100}>
        <View style={styles.section}>
          <View style={styles.sectionHeading}><AppText variant="heading2">Traditions & daily life</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>Brief snapshots, with space for regional and historical variation.</AppText></View>
          <View style={styles.traditionGrid}>
            {traditions.map(([icon, title, detail]) => <AppCard key={title} variant="flat" style={styles.traditionCard}>
              <AppText variant="heading2" accessibilityLabel={title}>{icon}</AppText>
              <AppText variant="subheading">{title}</AppText>
              <AppText variant="bodySmall" tone={theme.secondaryText}>{detail}</AppText>
            </AppCard>)}
          </View>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={140}>
        <View style={styles.section}>
          <View style={styles.sectionHeading}><AppText variant="heading2">Words to take with you</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>Tap the speaker to hear each phrase.</AppText></View>
          {phrases.map(([japanese, romaji, meaning]) => <AppCard key={japanese} variant="flat" style={styles.phraseCard}>
            <View style={styles.phraseCopy}><AppText variant="subheading">{japanese}</AppText><AppText variant="caption" tone={theme.secondaryText}>{romaji} · {meaning}</AppText></View>
            <SpeakJapaneseButton text={japanese} label={`Listen to ${japanese}`} />
          </AppCard>)}
        </View>
      </AnimatedEntrance>

      <Link href="/explore" asChild><AppButton label="Back to NIHONGO" variant="outline" /></Link>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.xl },
  note: { marginTop: Spacing.md, backgroundColor: '#FFF0E5' },
  section: { gap: Spacing.md },
  sectionHeading: { gap: Spacing.xs },
  foodCard: { overflow: 'hidden', padding: 0 },
  foodArt: { width: '100%', height: 170, alignItems: 'center', justifyContent: 'center', gap: Spacing.xs },
  foodPlate: { width: 116, height: 116, borderRadius: BorderRadius.pill, borderWidth: 8, backgroundColor: '#FFFFFFB8', alignItems: 'center', justifyContent: 'center' },
  foodArtLabel: { letterSpacing: 1.1, fontWeight: '700' },
  foodCopy: { padding: Spacing.md, gap: Spacing.sm },
  foodAction: { marginTop: Spacing.xs, fontWeight: '700' },
  recipe: { gap: Spacing.xs, borderRadius: BorderRadius.md, padding: Spacing.md },
  traditionGrid: { gap: Spacing.sm },
  traditionCard: { gap: Spacing.xs, backgroundColor: '#FFF9F4' },
  phraseCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  phraseCopy: { flex: 1, gap: Spacing.xxs },
});
