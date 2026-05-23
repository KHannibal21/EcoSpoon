import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

import Button from '../../src/components/Button';
import Card from '../../src/components/Card';
import Screen from '../../src/components/Screen';
import { dailyHabits, rotatingFacts, schoolChallenges } from '../../src/data/ecoContent';
import { colors, commonStyles, radius, spacing } from '../../src/styles/commonStyles';

export default function HomeScreen() {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;
  const [factIndex, setFactIndex] = useState(0);
  const [challengeIndex, setChallengeIndex] = useState(0);

  const activeFact = rotatingFacts[factIndex];
  const activeChallenge = schoolChallenges[challengeIndex];

  const factDots = useMemo(
    () =>
      rotatingFacts.map((fact, index) => (
        <View
          key={fact.title}
          style={[styles.dot, index === factIndex ? styles.dotActive : null]}
        />
      )),
    [factIndex],
  );

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 420,
        useNativeDriver: true,
      }),
      Animated.spring(translateY, {
        toValue: 0,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, [opacity, translateY]);

  useEffect(() => {
    const timer = setInterval(() => {
      setFactIndex((current) => (current + 1) % rotatingFacts.length);
    }, 4500);

    return () => clearInterval(timer);
  }, []);

  const showNextFact = () => {
    setFactIndex((current) => (current + 1) % rotatingFacts.length);
  };

  const showNextChallenge = () => {
    setChallengeIndex((current) => (current + 1) % schoolChallenges.length);
  };

  return (
    <Screen>
      <Animated.View style={[styles.content, { opacity, transform: [{ translateY }] }]}>
        <View style={styles.hero}>
          <View style={styles.logoBubble}>
            <Ionicons color={colors.white} name="leaf" size={30} />
          </View>
          <Text style={commonStyles.eyebrow}>EcoSpoon</Text>
          <Text style={commonStyles.title}>Жалықтырмайтын экоәдеттер</Text>
          <Text style={commonStyles.subtitle}>
            Мектеп жобасына арналған қарапайым қосымша: пластик азайып, пайдалы әрекет
            көбейеді.
          </Text>
        </View>

        <Card style={styles.missionCard} variant="mint">
          <View style={styles.missionTop}>
            <View style={styles.missionIcon}>
              <Ionicons color={colors.amberStrong} name="sparkles" size={24} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.cardTitle}>Бүгінгі мақсат</Text>
              <Text style={commonStyles.body}>
                Бір рет тамақтанғанда бір реттік пластик қасық қолданбау.
              </Text>
            </View>
          </View>
          <View style={styles.progressTrack}>
            <View style={styles.progressFill} />
          </View>
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>7</Text>
              <Text style={styles.statLabel}>күн қатарынан</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>21</Text>
              <Text style={styles.statLabel}>қасық аз</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>+1</Text>
              <Text style={styles.statLabel}>дұрыс таңдау</Text>
            </View>
          </View>
        </Card>

        <Card style={styles.factCard} variant={activeFact.variant}>
          <View style={styles.factHeader}>
            <View style={styles.factIcon}>
              <Ionicons color={colors.teal} name={activeFact.icon} size={28} />
            </View>
            <Pressable accessibilityRole="button" onPress={showNextFact} style={styles.smallButton}>
              <Ionicons color={colors.teal} name="refresh-outline" size={20} />
            </Pressable>
          </View>
          <Text style={styles.cardTitle}>{activeFact.title}</Text>
          <Text style={commonStyles.body}>{activeFact.text}</Text>
          <View style={styles.dots}>{factDots}</View>
        </Card>

        <Card style={styles.challengeCard} variant={activeChallenge.variant}>
          <View style={styles.challengeTop}>
            <View style={styles.challengeIcon}>
              <Ionicons color={colors.amberStrong} name={activeChallenge.icon} size={24} />
            </View>
            <View style={styles.flex}>
              <Text style={styles.cardTitle}>Квест: 5 минут</Text>
              <Text style={styles.challengeTitle}>{activeChallenge.title}</Text>
            </View>
          </View>
          <Text style={commonStyles.body}>{activeChallenge.text}</Text>
          <Button
            icon="shuffle-outline"
            onPress={showNextChallenge}
            title="Басқа тапсырма"
            variant="secondary"
          />
        </Card>

        <Card style={styles.habitsCard}>
          <View style={styles.cardTitleRow}>
            <Text style={styles.cardTitle}>Эко-тізім</Text>
            <Text style={styles.cardBadge}>2/3</Text>
          </View>
          {dailyHabits.map((habit) => (
            <View key={habit.title} style={styles.habitRow}>
              <View style={styles.habitLeft}>
                <View style={styles.habitIcon}>
                  <Ionicons color={colors.teal} name={habit.icon} size={22} />
                </View>
                <Text style={styles.habitText}>{habit.title}</Text>
              </View>
              <Ionicons
                color={habit.done ? colors.mintStrong : colors.softText}
                name={habit.done ? 'checkmark-circle' : 'ellipse-outline'}
                size={25}
              />
            </View>
          ))}
        </Card>

        <View style={styles.actions}>
          <Button
            icon="warning-outline"
            onPress={() => router.push('/plastic')}
            title="Пластик туралы білу"
          />
          <Button
            icon="restaurant-outline"
            onPress={() => router.push('/recipes')}
            title="Рецепттерді көру"
            variant="secondary"
          />
        </View>
      </Animated.View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    gap: spacing.lg,
  },
  flex: {
    flex: 1,
  },
  hero: {
    paddingTop: spacing.md,
    gap: spacing.sm,
  },
  logoBubble: {
    width: 64,
    height: 64,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
    backgroundColor: colors.mintStrong,
  },
  missionCard: {
    gap: spacing.lg,
  },
  missionTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  missionIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  progressTrack: {
    height: 12,
    borderRadius: radius.pill,
    overflow: 'hidden',
    backgroundColor: colors.white,
  },
  progressFill: {
    width: '68%',
    height: '100%',
    borderRadius: radius.pill,
    backgroundColor: colors.mintStrong,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  statItem: {
    flex: 1,
    minHeight: 72,
    justifyContent: 'center',
    padding: spacing.sm,
    borderRadius: radius.card,
    backgroundColor: 'rgba(255,255,255,0.68)',
  },
  statNumber: {
    color: colors.text,
    fontSize: 22,
    fontWeight: '900',
  },
  statLabel: {
    color: colors.muted,
    fontSize: 13,
    fontWeight: '700',
  },
  factCard: {
    gap: spacing.md,
  },
  factHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  factIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  smallButton: {
    width: 42,
    height: 42,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  dots: {
    flexDirection: 'row',
    gap: spacing.xs,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: radius.pill,
    backgroundColor: colors.border,
  },
  dotActive: {
    width: 22,
    backgroundColor: colors.mintStrong,
  },
  challengeCard: {
    gap: spacing.md,
  },
  challengeTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  challengeIcon: {
    width: 52,
    height: 52,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  challengeTitle: {
    color: colors.teal,
    fontSize: 15,
    fontWeight: '900',
    marginTop: spacing.xs,
  },
  habitsCard: {
    gap: spacing.md,
  },
  cardTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  cardTitle: {
    color: colors.text,
    fontSize: 19,
    fontWeight: '900',
    lineHeight: 24,
  },
  cardBadge: {
    color: colors.teal,
    fontSize: 14,
    fontWeight: '900',
    backgroundColor: colors.surfaceAlt,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
  },
  habitRow: {
    minHeight: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  habitLeft: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  habitIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.card,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceAlt,
  },
  habitText: {
    flex: 1,
    color: colors.text,
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 22,
  },
  actions: {
    gap: spacing.md,
  },
});
