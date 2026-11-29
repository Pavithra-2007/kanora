import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AnimatedEntrance, AppButton, AppCard, AppText, ScreenContainer } from '@/components/common';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import { japaneseFoods } from '@/features/culture/food-data';
import { useAppTheme } from '@/theme';

export default function FoodDetailScreen() {
  const theme = useAppTheme();
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const food = japaneseFoods.find((item) => item.id === slug);

  if (!food) {
    return <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AppText variant="heading2">Dish not found</AppText>
      <AppText variant="bodySmall" tone={theme.secondaryText}>Choose a dish from the NIHONGO food guide.</AppText>
      <Link href="/culture" asChild><AppButton label="Back to food & culture" variant="outline" /></Link>
    </ScreenContainer>;
  }

  return (
    <ScreenContainer scrollable contentContainerStyle={styles.content}>
      <AnimatedEntrance>
        <Link href="/culture" asChild><AppButton label="‹  Food & culture" variant="ghost" size="small" /></Link>
        <View style={[styles.art, { backgroundColor: food.color }]}>
          <View style={[styles.plate, { backgroundColor: theme.surface, borderColor: theme.surfaceSecondary }]}>
            <AppText variant="display" accessibilityLabel={`${food.name} illustration`} style={styles.glyph}>{food.glyph}</AppText>
          </View>
          <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.artLabel}>A TASTE OF JAPAN</AppText>
        </View>
        <AppText variant="heading1" tone={AuthBrand.forestGreen}>{food.name}</AppText>
        <AppText variant="heading3" tone={theme.secondaryText}>{food.japanese}</AppText>
        <AppText variant="bodySmall" tone={theme.secondaryText}>{food.romaji}</AppText>
      </AnimatedEntrance>

      <AnimatedEntrance delay={50}>
        <AppCard style={styles.descriptionCard}>
          <AppText variant="heading3" tone={AuthBrand.forestGreen}>A little about it</AppText>
          <AppText variant="bodyMedium">{food.description}</AppText>
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={90}>
        <AppCard variant="flat" style={[styles.ingredientsCard, { backgroundColor: theme.surfaceSecondary }]}>
          <AppText variant="heading3" tone={AuthBrand.forestGreen}>Main ingredients</AppText>
          {food.ingredients.map((ingredient) => <AppText key={ingredient} variant="bodySmall" tone={theme.secondaryText}>•  {ingredient}</AppText>)}
        </AppCard>
      </AnimatedEntrance>

      <AnimatedEntrance delay={130}>
        <AppCard style={styles.recipeCard}>
          <AppText variant="heading3" tone={AuthBrand.forestGreen}>Simple recipe idea</AppText>
          <AppText variant="bodySmall" tone={theme.secondaryText}>Recipes vary by household and region. These are beginner-friendly home ideas.</AppText>
          {food.steps.map((step, index) => <View key={step} style={styles.stepRow}>
            <View style={[styles.stepNumber, { backgroundColor: theme.primarySoft }]}><AppText variant="caption" tone={AuthBrand.forestGreen}>{index + 1}</AppText></View>
            <AppText variant="bodySmall" style={styles.stepText}>{step}</AppText>
          </View>)}
        </AppCard>
      </AnimatedEntrance>

      <AppText variant="caption" tone={theme.secondaryText} style={styles.safetyNote}>Ask an adult to help with hot pans, boiling water, sharp tools, and frying. Follow local food-safety guidance.</AppText>
      <Link href="/culture" asChild><AppButton label="Back to all dishes and traditions" variant="outline" /></Link>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  content: { paddingVertical: Spacing.xl, gap: Spacing.md },
  art: { height: 210, borderRadius: BorderRadius.lg, alignItems: 'center', justifyContent: 'center', gap: Spacing.sm, marginVertical: Spacing.sm },
  plate: { width: 132, height: 132, borderWidth: 8, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center' },
  glyph: { fontSize: 70, lineHeight: 82 },
  artLabel: { letterSpacing: 1.3, fontWeight: '700' },
  descriptionCard: { gap: Spacing.sm },
  ingredientsCard: { gap: Spacing.sm },
  recipeCard: { gap: Spacing.md },
  stepRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  stepNumber: { width: 28, height: 28, borderRadius: BorderRadius.pill, alignItems: 'center', justifyContent: 'center' },
  stepText: { flex: 1, paddingTop: Spacing.xxs },
  safetyNote: { lineHeight: 18 },
});
