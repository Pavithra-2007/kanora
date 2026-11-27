import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { AppButton, AppCard, AppHeader, AppText, ScreenContainer } from '@/components/common';
import { AnimatedEntrance } from '@/components/common/AnimatedEntrance';
import { BorderRadius, Spacing } from '@/constants/theme';
import { SpeakJapaneseButton } from '@/features/kana/components/SpeakJapaneseButton';
import { useAppTheme } from '@/theme';

const foods = [
  { id: 'sushi', japanese: '寿司', romaji: 'sushi', name: 'Sushi', photo: 'JapanesFood.jpg', description: 'Vinegared rice paired with fish, vegetables, or egg.', ingredients: 'Sushi rice · nori · cucumber · cooked egg or fish', steps: ['Season cooked rice with a little rice vinegar.', 'Place a small portion with your chosen filling.', 'Shape gently and serve with soy sauce if you like.'], color: '#FBE8EC' },
  { id: 'ramen', japanese: 'ラーメン', romaji: 'rāmen', name: 'Ramen', photo: 'Bowl_of_ramen.jpg', description: 'Noodles served in a savoury broth with toppings.', ingredients: 'Ramen noodles · broth · spring onion · egg · vegetables', steps: ['Warm the broth in a pot.', 'Cook noodles as directed on their packet.', 'Add noodles and toppings to a bowl, then pour over broth.'], color: '#FFF0E5' },
  { id: 'onigiri', japanese: 'おにぎり', romaji: 'onigiri', name: 'Onigiri', photo: 'Three-onigiris.jpg', description: 'A portable rice ball, often wrapped with nori.', ingredients: 'Warm rice · nori · sesame · optional cooked filling', steps: ['Wet clean hands and add a little salt.', 'Shape rice around a small filling into a triangle.', 'Wrap with nori and enjoy fresh.'], color: '#EFF4EC' },
  { id: 'tempura', japanese: '天ぷら', romaji: 'tempura', name: 'Tempura', photo: 'Tempura.JPG', description: 'Lightly battered vegetables or seafood, cooked until crisp.', ingredients: 'Vegetables · flour · cold water · dipping sauce', steps: ['Mix flour and cold water briefly for a light batter.', 'Coat vegetables in a thin layer.', 'Cook in hot oil until crisp with adult supervision.'], color: '#FFF0E5' },
  { id: 'takoyaki', japanese: 'たこ焼き', romaji: 'takoyaki', name: 'Takoyaki', photo: 'Takoyaki.jpg', description: 'Round Osaka-style savoury bites, traditionally filled with octopus.', ingredients: 'Batter · cooked octopus · spring onion · takoyaki sauce', steps: ['Pour batter into a takoyaki pan.', 'Add small pieces of filling and spring onion.', 'Turn as they cook until golden; ask an adult to handle the hot pan.'], color: '#FBE8EC' },
  { id: 'udon', japanese: 'うどん', romaji: 'udon', name: 'Udon', photo: 'Udon-M1336.jpg', description: 'Thick wheat noodles served hot in broth or chilled with a dip.', ingredients: 'Udon noodles · dashi-style broth · spring onion · tofu', steps: ['Prepare the broth and warm it gently.', 'Boil or warm noodles following the packet directions.', 'Serve together with spring onion and tofu.'], color: '#EFF4EC' },
  { id: 'matcha', japanese: '抹茶スイーツ', romaji: 'matcha suītsu', name: 'Matcha desserts', photo: 'Matcha_parfait_at_dessert_parlour_in_Brisbane.jpg', description: 'Sweets flavoured with finely ground green tea powder.', ingredients: 'Matcha · milk or yoghurt · ice cream · fruit · granola', steps: ['Whisk a little matcha with warm water until smooth.', 'Layer yoghurt or ice cream with fruit and granola.', 'Drizzle the matcha mixture on top.'], color: '#EFF4EC' },
  { id: 'mochi', japanese: 'もち', romaji: 'mochi', name: 'Mochi', photo: 'Mochi_with_Red_bean_paste_filling.jpg', description: 'Soft, chewy rice cakes enjoyed in many sweet and savoury ways.', ingredients: 'Mochiko or glutinous rice · water · optional red bean paste', steps: ['Mix rice flour and water into a smooth batter.', 'Steam or microwave in short intervals, stirring carefully.', 'Cool until safe to handle and shape with filling.'], color: '#FBE8EC' },
] as const;

const traditions = [
  ['🌸', 'Hanami & sakura', 'In spring, people enjoy cherry blossoms together. Blooming dates vary by region.'],
  ['🏮', 'Matsuri', 'Local festivals can honour a shrine, season, or community; each place has its own traditions.'],
  ['👘', 'Kimono & yukata', 'Kimono are traditional garments. Yukata are lighter garments often worn at summer events.'],
  ['🍵', 'Tea ceremony · 茶道', 'Sadō is a mindful way of preparing and sharing matcha, shaped by hospitality and seasonal details.'],
  ['🏠', 'Traditional homes', 'Some homes have tatami rooms and sliding doors. Shoes are usually removed at the entrance.'],
  ['🙇', 'Greetings & bowing', 'A small bow may accompany a greeting or thanks. The setting and relationship affect what feels natural.'],
  ['🍚', 'Food etiquette', 'Itadakimasu is often said before a meal and gochisōsama after, as expressions of appreciation.'],
  ['🎋', 'Seasonal celebrations', 'Events like Tanabata and New Year traditions connect community, food, and the changing seasons.'],
] as const;

const phrases = [
  ['いただきます', 'itadakimasu', 'A phrase of thanks before eating'],
  ['ごちそうさまでした', 'gochisōsama deshita', 'Thanks for the meal'],
  ['こんにちは', 'konnichiwa', 'Hello'],
  ['ありがとうございます', 'arigatō gozaimasu', 'Thank you'],
] as const;

function commonsImage(fileName: string) {
  return `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}?width=900`;
}

export default function CultureScreen() {
  const theme = useAppTheme();
  const [openRecipe, setOpenRecipe] = useState<string | null>(null);

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/explore" asChild><AppButton label="‹  NIHONGO" variant="ghost" size="small" /></Link>
        <AppHeader title="Discover Japan" subtitle="A little language, food, and everyday culture—one stop at a time." />
        <AppCard variant="flat" style={styles.note}>
          <AppText variant="bodySmall" tone={theme.text}>Explore regional traditions as a snapshot, not a rulebook: customs vary between families, places, and occasions.</AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={45}>
        <View style={styles.section}>
          <View style={styles.sectionHeading}><AppText variant="heading2">A table in Japan</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>Eight familiar dishes with simple home-style ideas.</AppText></View>
          {foods.map((food, index) => {
            const expanded = openRecipe === food.id;
            const fileLabel = food.photo.replaceAll('_', ' ');
            return (
              <AnimatedEntrance key={food.id} delay={index * 25}>
                <AppCard style={styles.foodCard}>
                  <Image source={{ uri: commonsImage(food.photo) }} contentFit="cover" accessibilityLabel={`${food.name} Japanese dish`} style={styles.foodImage} />
                  <View style={styles.foodCopy}>
                    <AppText variant="caption" tone={theme.primaryDark}>{food.japanese} · {food.romaji}</AppText>
                    <AppText variant="heading3">{food.name}</AppText>
                    <AppText variant="bodySmall" tone={theme.secondaryText}>{food.description}</AppText>
                    <AppText variant="caption" tone={theme.secondaryText}>MAIN INGREDIENTS</AppText>
                    <AppText variant="bodySmall">{food.ingredients}</AppText>
                    <AppButton label={expanded ? 'Hide simple recipe' : 'Show simple recipe'} variant="outline" size="small" accessibilityLabel={`${expanded ? 'Hide' : 'Show'} ${food.name} recipe`} onPress={() => setOpenRecipe(expanded ? null : food.id)} />
                    {expanded ? <View style={[styles.recipe, { backgroundColor: food.color }]}>
                      <AppText variant="bodyMedium">A simple home-style idea</AppText>
                      {food.steps.map((step, stepIndex) => <AppText key={step} variant="bodySmall" tone={theme.secondaryText}>{stepIndex + 1}. {step}</AppText>)}
                    </View> : null}
                    <Link href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(fileLabel).replaceAll('%20', '_')}` as `https://${string}`} asChild>
                      <AppButton label="Photo source & license ↗" variant="ghost" size="small" />
                    </Link>
                  </View>
                </AppCard>
              </AnimatedEntrance>
            );
          })}
          <AppText variant="caption" tone={theme.secondaryText}>Home ideas only. Please ask an adult to help with hot oil, pans, or sharp tools.</AppText>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={100}>
        <View style={styles.section}>
          <View style={styles.sectionHeading}><AppText variant="heading2">Culture along the way</AppText><AppText variant="bodySmall" tone={theme.secondaryText}>Small windows into seasonal life, clothing, and hospitality.</AppText></View>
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

      <AppCard variant="flat" style={styles.sourceCard}>
        <AppText variant="heading3">Keep exploring</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>Food and customs references: Japan National Tourism Organization.</AppText>
        <Link href="https://www.japan.travel/en/guide/japanese-food-etiquette/" asChild><AppButton label="Japanese food & etiquette ↗" variant="ghost" size="small" /></Link>
        <Link href="https://www.japan.travel/en/guide/japans-cultural-heritage/" asChild><AppButton label="Traditional arts & culture ↗" variant="ghost" size="small" /></Link>
      </AppCard>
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
  foodImage: { width: '100%', height: 170, backgroundColor: '#FBE8EC' },
  foodCopy: { padding: Spacing.md, gap: Spacing.sm },
  recipe: { gap: Spacing.xs, borderRadius: BorderRadius.md, padding: Spacing.md },
  traditionGrid: { gap: Spacing.sm },
  traditionCard: { gap: Spacing.xs, backgroundColor: '#FFF9F4' },
  phraseCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md },
  phraseCopy: { flex: 1, gap: Spacing.xxs },
  sourceCard: { gap: Spacing.xs },
});
