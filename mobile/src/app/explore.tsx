import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { AnimatedEntrance, AppButton, AppCard, AppText, ScreenContainer } from '@/components/common';
import { AuthBrand } from '@/constants/auth-brand';
import { BorderRadius, Spacing } from '@/constants/theme';
import {
  cultureCards,
  historyTimeline,
  jlptLevels,
  kanjiExamples,
  writingSystems,
} from '@/features/explore/explore-data';

export default function ExploreScreen() {
  return (
    <ScreenContainer scrollable style={styles.screen} contentContainerStyle={styles.page}>
      <AnimatedEntrance>
        <View style={styles.topBar}>
          <Link href="/welcome" asChild>
            <AppButton label="‹  Welcome" labelColor={AuthBrand.forestGreen} variant="ghost" size="small" />
          </Link>
          <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.topLabel}>KANORA · EXPLORE</AppText>
        </View>
        <View style={styles.heroHeading}>
          <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.eyebrow}>A FIRST LOOK AT JAPAN</AppText>
          <AppText variant="heading1" tone={AuthBrand.forestGreen} style={styles.heroTitle}>
            A language. A culture. A thousand little discoveries.
          </AppText>
          <AppText variant="bodyMedium" tone={AuthBrand.muted}>
            Explore Japan and get to know the Japanese language before you begin.
          </AppText>
        </View>
        <ExploreArtwork />
      </AnimatedEntrance>

      <AnimatedEntrance delay={65}>
        <View style={styles.section}>
          <SectionHeading number="01" title="A short story of Japan" subtitle="Discover Japan through a few important eras." />
          <AppCard style={styles.introCard}>
            <AppText variant="bodySmall" tone={AuthBrand.forestGreen}>
              Japan is an island country in East Asia with communities and traditions shaped by many regions, landscapes, and centuries of change.
            </AppText>
            <AppText variant="caption" tone={AuthBrand.muted}>
              Dates for early periods are approximate; historians may use different boundaries.
            </AppText>
          </AppCard>
          <View style={styles.timeline}>
            {historyTimeline.map((item, index) => (
              <TimelineItem key={item.period} {...item} last={index === historyTimeline.length - 1} />
            ))}
          </View>
          <AppCard variant="flat" style={styles.heritageCard}>
            <AppText variant="heading3" tone={AuthBrand.forestGreen}>Living heritage</AppText>
            <AppText variant="bodySmall" tone={AuthBrand.muted}>
              Shrines, temples, crafts, festivals, poetry, and regional food carry traditions forward. Culture changes over time, and each community has its own story.
            </AppText>
          </AppCard>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={90}>
        <View style={styles.section}>
          <SectionHeading number="02" title="Meet the Japanese language" subtitle="A few building blocks make a new language feel less mysterious." />
          <AppCard style={styles.languageCard}>
            <FactRow icon="語" title="A language with its own rhythm">
              Japanese has its own grammar, sounds, and ways to express politeness. It is not a direct word-for-word copy of English.
            </FactRow>
            <View style={styles.softDivider} />
            <FactRow icon="文" title="The verb often comes last">
              A simple pattern is topic–object–verb: わたしは本を読みます (Watashi wa hon o yomimasu) — “I read a book.”
            </FactRow>
            <View style={styles.softDivider} />
            <FactRow icon="は" title="Small particles show how words connect">
              In that example, は marks the topic and を marks the object. Japanese sentences often leave out words when context makes them clear.
            </FactRow>
          </AppCard>
          <AppCard variant="flat" style={styles.whyCard}>
            <AppText variant="heading3" tone={AuthBrand.forestGreen}>Why learn Japanese?</AppText>
            <AppText variant="bodySmall" tone={AuthBrand.muted}>
              Chat with people, travel with more confidence, enjoy stories and games in their original language, and explore study or career interests.
            </AppText>
          </AppCard>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={110}>
        <View style={styles.section}>
          <SectionHeading number="03" title="Three ways Japanese is written" subtitle="Each system has a different job. You will learn to read them together." />
          {writingSystems.map((system) => (
            <AppCard key={system.name} style={styles.scriptCard}>
              <View style={styles.scriptHeader}>
                <View style={[styles.scriptMark, { backgroundColor: system.color }]}>
                  <AppText variant="heading2" tone={AuthBrand.forestGreen}>{system.icon}</AppText>
                </View>
                <View style={styles.scriptTitleGroup}>
                  <AppText variant="heading3" tone={AuthBrand.forestGreen}>{system.name}</AppText>
                  <AppText variant="caption" tone={AuthBrand.muted}>{system.subtitle}</AppText>
                </View>
              </View>
              <AppText variant="bodySmall" tone={AuthBrand.muted}>{system.description}</AppText>
              <View style={styles.characterRow}>
                {system.examples.map((character) => (
                  <View key={character} style={[styles.characterCell, { backgroundColor: system.color }]}>
                    <AppText variant="heading3" tone={AuthBrand.forestGreen}>{character}</AppText>
                  </View>
                ))}
              </View>
              <AppText variant="caption" tone={AuthBrand.muted}>{system.detail}</AppText>
              <Link href={{ pathname: '/kana/[script]', params: { script: system.route } }} asChild>
                <AppButton label={`Explore ${system.name}`} labelColor={AuthBrand.forestGreen} variant="outline" />
              </Link>
            </AppCard>
          ))}
          <AppCard style={styles.kanjiCard}>
            <View style={styles.scriptHeader}>
              <View style={[styles.scriptMark, styles.kanjiMark]}>
                <AppText variant="heading2" tone={AuthBrand.forestGreen}>漢</AppText>
              </View>
              <View style={styles.scriptTitleGroup}>
                <AppText variant="heading3" tone={AuthBrand.forestGreen}>Kanji</AppText>
                <AppText variant="caption" tone={AuthBrand.muted}>Characters that carry meaning</AppText>
              </View>
            </View>
            <AppText variant="bodySmall" tone={AuthBrand.muted}>
              Kanji are characters used to write meaningful parts of words. A character can have different readings depending on the word around it.
            </AppText>
            <View style={styles.kanjiRow}>
              {kanjiExamples.map((item) => (
                <View key={item.character} style={styles.kanjiCell}>
                  <AppText variant="heading2" tone={AuthBrand.forestGreen}>{item.character}</AppText>
                  <AppText variant="caption" tone={AuthBrand.muted} style={styles.kanjiMeaning}>{item.meaning}</AppText>
                </View>
              ))}
            </View>
            <AppText variant="caption" tone={AuthBrand.muted}>
              Japan’s official Jōyō Kanji list has 2,136 characters as a guide for common use; Japanese writing includes more characters beyond that list.
            </AppText>
          </AppCard>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={140}>
        <View style={styles.section}>
          <SectionHeading number="04" title="Your path from N5 to N1" subtitle="Five JLPT levels build from basic understanding to advanced comprehension." />
          <View style={styles.levelList}>
            {jlptLevels.map((item, index) => (
              <LevelCard key={item.level} {...item} index={index} />
            ))}
          </View>
          <AppCard variant="flat" style={styles.studySkills}>
            <AppText variant="heading3" tone={AuthBrand.forestGreen}>Learn beyond the test</AppText>
            <AppText variant="bodySmall" tone={AuthBrand.muted}>
              KANORA practice can include vocabulary, grammar, reading, writing, listening, and speaking. The JLPT itself assesses language knowledge, reading, and listening; it does not directly test speaking or composition.
            </AppText>
            <View style={styles.skillChips}>
              {['Vocabulary', 'Grammar', 'Reading', 'Writing', 'Listening', 'Speaking'].map((skill) => (
                <View key={skill} style={styles.skillChip}>
                  <AppText variant="caption" tone={AuthBrand.forestGreen} style={styles.skillChipText}>{skill}</AppText>
                </View>
              ))}
            </View>
          </AppCard>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={170}>
        <View style={styles.section}>
          <SectionHeading number="05" title="Culture, season by season" subtitle="Small windows into everyday life and celebrations across Japan." />
          <View style={styles.cultureGrid}>
            {cultureCards.map((card) => (
              <CultureCard key={card.title} {...card} />
            ))}
          </View>
          <Link href="/culture" asChild>
            <AppButton label="Discover Japanese culture & food" labelColor={AuthBrand.forestGreen} variant="outline" />
          </Link>
          <AppCard style={styles.greetingCard}>
            <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.eyebrow}>A FEW WORDS TO BEGIN</AppText>
            <View style={styles.phraseRow}>
              <Phrase japanese="おはよう" reading="ohayō" meaning="Good morning" />
              <Phrase japanese="こんにちは" reading="konnichiwa" meaning="Hello" />
              <Phrase japanese="ありがとう" reading="arigatō" meaning="Thank you" />
            </View>
          </AppCard>
        </View>
      </AnimatedEntrance>

      <AnimatedEntrance delay={190}>
        <View style={styles.references}>
          <AppText variant="caption" tone={AuthBrand.muted} style={styles.referenceLabel}>EXPLORE TRUSTED REFERENCES</AppText>
          <SourceLink href="https://dl.ndl.go.jp/view/prepareDownload?itemId=info%3Andljp%2Fpid%2F14579796" label="National Diet Library · History overview" />
          <SourceLink href="https://www.bunka.go.jp/tokei_hakusho_shuppan/hakusho_nenjihokokusho/archive/pdf/93867401_01.pdf" label="Agency for Cultural Affairs · Jōyō Kanji" />
          <SourceLink href="https://www.jpf.go.jp/e/project/japanese/teach/tsushin/news/202211.html" label="Japan Foundation · Japanese basics" />
          <SourceLink href="https://www.jlpt.jp/e/about/levelsummary.html" label="Official JLPT · Level guide" />
          <SourceLink href="https://www.japan.travel/en/responsible-travel-guide/japanese-customs-and-etiquette/" label="JNTO · Customs and etiquette" />
        </View>
        <View style={styles.endNote}>
          <AppText variant="caption" tone={AuthBrand.muted} style={styles.endNoteText}>
            Your Japanese journey can start with one new word.
          </AppText>
          <View style={styles.footerActions}>
            <View style={styles.footerAction}>
              <Link href="/register" asChild>
                <AppButton label="Create account" labelColor={AuthBrand.forestGreen} variant="primary" size="small" style={styles.footerButton} />
              </Link>
            </View>
            <View style={styles.footerAction}>
              <Link href="/welcome" asChild>
                <AppButton label="Back to KANORA" labelColor={AuthBrand.forestGreen} variant="ghost" size="small" style={styles.footerButton} />
              </Link>
            </View>
          </View>
        </View>
      </AnimatedEntrance>
    </ScreenContainer>
  );
}

function ExploreArtwork() {
  return (
    <View style={styles.artwork}>
      <Image
        source={require('../../assets/branding/welcome-girl-ninja.jpg')}
        contentFit="cover"
        accessibilityLabel="A lone ninja and cherry blossoms in a mountain valley"
        style={styles.artworkImage}
      />
      <Image
        source={require('../../assets/branding/welcome-boy-ninja.jpg')}
        contentFit="cover"
        accessibilityLabel="Boy ninja in a mountain valley"
        style={styles.artworkImage}
      />
      <View style={styles.artworkLabel}>
        <AppText variant="caption" tone="#FFFFFF" style={styles.artworkLabelText}>
          BEGINNER’S GUIDE TO JAPAN & JAPANESE
        </AppText>
      </View>
    </View>
  );
}

function SectionHeading({ number, title, subtitle }: { number: string; title: string; subtitle: string }) {
  return (
    <View style={styles.sectionHeading}>
      <AppText variant="caption" tone={AuthBrand.peachCoral} style={styles.sectionNumber}>{number} / KANORA GUIDE</AppText>
      <AppText variant="heading2" tone={AuthBrand.forestGreen} style={styles.sectionTitle}>{title}</AppText>
      <AppText variant="bodySmall" tone={AuthBrand.muted}>{subtitle}</AppText>
    </View>
  );
}

function TimelineItem({
  period,
  dates,
  icon,
  detail,
  last,
}: {
  period: string;
  dates: string;
  icon: string;
  detail: string;
  last: boolean;
}) {
  return (
    <View style={styles.timelineItem}>
      <View style={styles.timelineRail}>
        <View style={styles.timelineDot} />
        {!last ? <View style={styles.timelineLine} /> : null}
      </View>
      <AppCard style={styles.timelineCard}>
        <View style={styles.timelineHeader}>
          <View style={styles.timelineIcon}>
            <AppText variant="bodyMedium" accessibilityLabel={period}>{icon}</AppText>
          </View>
          <AppText variant="heading3" tone={AuthBrand.forestGreen} style={styles.timelineTitle}>{period}</AppText>
          <AppText variant="caption" tone={AuthBrand.muted} style={styles.timelineDates}>{dates}</AppText>
        </View>
        <AppText variant="bodySmall" tone={AuthBrand.muted}>{detail}</AppText>
      </AppCard>
    </View>
  );
}

function FactRow({ icon, title, children }: { icon: string; title: string; children: string }) {
  return (
    <View style={styles.factRow}>
      <View style={styles.factIcon}>
        <AppText variant="bodyMedium" tone={AuthBrand.forestGreen}>{icon}</AppText>
      </View>
      <View style={styles.factCopy}>
        <AppText variant="bodyMedium" tone={AuthBrand.forestGreen} style={styles.factTitle}>{title}</AppText>
        <AppText variant="bodySmall" tone={AuthBrand.muted}>{children}</AppText>
      </View>
    </View>
  );
}

function LevelCard({ level, stage, detail, index }: { level: string; stage: string; detail: string; index: number }) {
  return (
    <AppCard style={[styles.levelCard, index % 2 === 1 && styles.levelCardAlternate]}>
      <View style={[styles.levelBadge, index % 2 === 1 && styles.levelBadgeAlternate]}>
        <AppText variant="heading3" tone={AuthBrand.forestGreen}>{level}</AppText>
      </View>
      <View style={styles.levelCopy}>
        <AppText variant="bodyMedium" tone={AuthBrand.forestGreen} style={styles.levelStage}>{stage}</AppText>
        <AppText variant="bodySmall" tone={AuthBrand.muted}>{detail}</AppText>
      </View>
    </AppCard>
  );
}

function CultureCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  return (
    <AppCard style={styles.cultureCard}>
      <AppText variant="heading2" accessibilityLabel={title}>{icon}</AppText>
      <AppText variant="bodyMedium" tone={AuthBrand.forestGreen} style={styles.cultureTitle}>{title}</AppText>
      <AppText variant="bodySmall" tone={AuthBrand.muted}>{text}</AppText>
    </AppCard>
  );
}

function Phrase({ japanese, reading, meaning }: { japanese: string; reading: string; meaning: string }) {
  return (
    <View style={styles.phraseCard}>
      <AppText variant="bodyMedium" tone={AuthBrand.forestGreen} style={styles.phraseJapanese}>{japanese}</AppText>
      <AppText variant="caption" tone={AuthBrand.muted}>{reading}</AppText>
      <AppText variant="caption" tone={AuthBrand.muted}>{meaning}</AppText>
    </View>
  );
}

function SourceLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href as `https://${string}`} asChild>
      <AppButton label={label} labelColor={AuthBrand.forestGreen} variant="ghost" size="small" style={styles.sourceLink} />
    </Link>
  );
}

const styles = StyleSheet.create({
  screen: { backgroundColor: AuthBrand.softCream },
  page: {
    flexGrow: 1,
    alignItems: 'stretch',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.xl,
  },
  topBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: Spacing.md },
  topLabel: { letterSpacing: 1.2, fontWeight: '700' },
  heroHeading: { gap: Spacing.sm, paddingBottom: Spacing.md },
  eyebrow: { letterSpacing: 1.5, fontWeight: '700' },
  heroTitle: { lineHeight: 38 },
  artwork: {
    width: '100%',
    height: 174,
    flexDirection: 'row',
    overflow: 'hidden',
    borderRadius: BorderRadius.lg,
    backgroundColor: AuthBrand.forestGreen,
    borderWidth: 1,
    borderColor: AuthBrand.sageGreen,
  },
  artworkImage: { flex: 1, height: '100%' },
  artworkLabel: { position: 'absolute', left: Spacing.sm, right: Spacing.sm, bottom: Spacing.sm, alignItems: 'center' },
  artworkLabelText: { paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xxs, borderRadius: BorderRadius.pill, backgroundColor: 'rgba(20,29,25,0.76)', letterSpacing: 0.6, fontWeight: '700' },
  section: { gap: Spacing.md },
  sectionHeading: { gap: Spacing.xs, paddingBottom: Spacing.xs },
  sectionNumber: { letterSpacing: 1.2, fontWeight: '700' },
  sectionTitle: { lineHeight: 31 },
  introCard: { gap: Spacing.sm, borderColor: AuthBrand.border, backgroundColor: AuthBrand.surface },
  timeline: { gap: Spacing.sm },
  timelineItem: { flexDirection: 'row', alignItems: 'stretch', gap: Spacing.sm, minHeight: 96 },
  timelineRail: { width: 16, alignItems: 'center' },
  timelineDot: { width: 11, height: 11, borderRadius: BorderRadius.pill, backgroundColor: AuthBrand.peachCoral, borderWidth: 2, borderColor: AuthBrand.softCream, marginTop: Spacing.md },
  timelineLine: { width: 2, flex: 1, backgroundColor: AuthBrand.sageGreen },
  timelineCard: { flex: 1, gap: Spacing.xs, padding: Spacing.md, backgroundColor: AuthBrand.surface, borderColor: AuthBrand.border },
  timelineHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.xs, flexWrap: 'wrap' },
  timelineIcon: { width: 32, height: 32, borderRadius: BorderRadius.pill, backgroundColor: '#FBE8EC', alignItems: 'center', justifyContent: 'center' },
  timelineTitle: { lineHeight: 24 },
  timelineDates: { marginLeft: 'auto' },
  heritageCard: { gap: Spacing.xs, backgroundColor: '#EFF4EC', borderColor: AuthBrand.sageGreen },
  languageCard: { gap: Spacing.md, backgroundColor: AuthBrand.surface, borderColor: AuthBrand.border },
  factRow: { flexDirection: 'row', alignItems: 'flex-start', gap: Spacing.sm },
  factIcon: { width: 36, height: 36, borderRadius: BorderRadius.md, backgroundColor: '#FBE8EC', alignItems: 'center', justifyContent: 'center' },
  factCopy: { flex: 1, gap: Spacing.xxs },
  factTitle: { fontWeight: '700' },
  softDivider: { height: StyleSheet.hairlineWidth, backgroundColor: AuthBrand.border },
  whyCard: { gap: Spacing.xs, backgroundColor: '#FFF0E5' },
  scriptCard: { gap: Spacing.sm, backgroundColor: AuthBrand.surface, borderColor: AuthBrand.border },
  scriptHeader: { flexDirection: 'row', alignItems: 'center', gap: Spacing.sm },
  scriptMark: { width: 48, height: 48, borderRadius: BorderRadius.md, alignItems: 'center', justifyContent: 'center', backgroundColor: '#FBE8EC' },
  scriptTitleGroup: { flex: 1, gap: 1 },
  characterRow: { flexDirection: 'row', gap: Spacing.xs },
  characterCell: { flex: 1, minHeight: 48, borderRadius: BorderRadius.sm, alignItems: 'center', justifyContent: 'center' },
  kanjiCard: { gap: Spacing.md, backgroundColor: AuthBrand.surface, borderColor: AuthBrand.border },
  kanjiMark: { backgroundColor: '#EFF4EC' },
  kanjiRow: { flexDirection: 'row', justifyContent: 'space-between', gap: Spacing.xxs },
  kanjiCell: { flex: 1, minWidth: 0, alignItems: 'center', gap: Spacing.xxs },
  kanjiMeaning: { textAlign: 'center', flexShrink: 1 },
  levelList: { gap: Spacing.sm },
  levelCard: { flexDirection: 'row', alignItems: 'center', gap: Spacing.md, padding: Spacing.md, backgroundColor: AuthBrand.surface, borderColor: AuthBrand.border },
  levelCardAlternate: { backgroundColor: '#F8F5FB' },
  levelBadge: { width: 48, height: 48, borderRadius: BorderRadius.pill, backgroundColor: AuthBrand.blossomPink, alignItems: 'center', justifyContent: 'center' },
  levelBadgeAlternate: { backgroundColor: '#E7E0F2' },
  levelCopy: { flex: 1, gap: Spacing.xxs },
  levelStage: { fontWeight: '700' },
  studySkills: { gap: Spacing.sm, backgroundColor: '#EFF4EC', borderColor: AuthBrand.sageGreen },
  skillChips: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  skillChip: { paddingHorizontal: Spacing.sm, paddingVertical: Spacing.xs, borderRadius: BorderRadius.pill, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: AuthBrand.sageGreen },
  skillChipText: { fontWeight: '600' },
  cultureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.sm },
  cultureCard: { width: '48%', flexGrow: 1, flexBasis: 142, minHeight: 164, gap: Spacing.xs, padding: Spacing.md, backgroundColor: AuthBrand.surface, borderColor: AuthBrand.border },
  cultureTitle: { fontWeight: '700' },
  greetingCard: { gap: Spacing.md, backgroundColor: '#FFF0E5', borderColor: AuthBrand.peachCoral },
  phraseRow: { flexDirection: 'row', flexWrap: 'wrap', gap: Spacing.xs },
  phraseCard: { flex: 1, minWidth: 90, gap: 2, padding: Spacing.xs, borderRadius: BorderRadius.md, backgroundColor: AuthBrand.surface, alignItems: 'center' },
  phraseJapanese: { fontWeight: '700' },
  references: { gap: Spacing.xxs, paddingTop: Spacing.md },
  referenceLabel: { letterSpacing: 1, fontWeight: '700', paddingHorizontal: Spacing.md, paddingBottom: Spacing.xs },
  sourceLink: { alignSelf: 'stretch', justifyContent: 'flex-start' },
  endNote: { alignItems: 'center', gap: Spacing.sm, paddingTop: Spacing.md, borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: AuthBrand.border },
  endNoteText: { textAlign: 'center' },
  footerActions: { width: '100%', flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: Spacing.xs },
  footerAction: { flexGrow: 1, flexBasis: 125, maxWidth: 240 },
  footerButton: { width: '100%' },
});
