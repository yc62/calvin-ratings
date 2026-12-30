import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { getKnightTier, ratingsToNextTier } from '@/utils/format';

interface ImpactScoreCardProps {
  ratingsCount: number;
  helpfulVotes: number;
}

/**
 * A card on the ratings screen summarizing the user's impact: their rater
 * tier (derived from rating count), progress toward the next tier, and
 * stats for ratings submitted and helpful votes received.
 *
 * @param ratingsCount - Number of ratings the user has submitted.
 * @param helpfulVotes - Number of helpful votes the user has received.
 */
export function ImpactScoreCard({ ratingsCount, helpfulVotes }: ImpactScoreCardProps) {
  // Tier and progress toward the next tier, based on rating count.
  const tier = getKnightTier(ratingsCount);
  const remaining = ratingsToNextTier(ratingsCount);

  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.tierLabel}>{tier.label} rater</Text>
        {/* What the next tier takes, or a "maxed out" message at the top tier
            (where there is no next tier). */}
        <Text style={styles.tierNext}>
          {tier.next ? `${remaining} more ${remaining === 1 ? 'rating' : 'ratings'} to ${tier.next}` : 'Top tier reached'}
        </Text>
      </View>

      {/* Progress bar width matches the tier progress percentage. */}
      <View style={styles.progressTrack}>
        <View style={[styles.progressFill, { width: `${Math.round(tier.progress * 100)}%` }]} />
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{ratingsCount}</Text>
          <Text style={styles.statLabel}>Ratings submitted</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{helpfulVotes}</Text>
          <Text style={styles.statLabel}>Helpful votes</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.maroon,
    borderRadius: 16,
    padding: 16,
    gap: 16,
  },
  tierLabel: {
    fontFamily: Typography.semiBold,
    fontSize: 18,
    color: Colors.white,
  },
  tierNext: {
    fontFamily: Typography.medium,
    fontSize: 12,
    color: Colors.goldSoft,
    marginTop: 4,
  },
  progressTrack: {
    height: 8,
    borderRadius: 999,
    backgroundColor: Colors.maroonSoft,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 999,
    backgroundColor: Colors.gold,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statBlock: {
    flex: 1,
  },
  statDivider: {
    width: 1,
    height: 32,
    backgroundColor: Colors.maroonSoft,
    marginHorizontal: 12,
  },
  statValue: {
    fontFamily: Typography.semiBold,
    fontSize: 24,
    fontVariant: ['tabular-nums'],
    color: Colors.white,
  },
  statLabel: {
    fontFamily: Typography.medium,
    fontSize: 12,
    color: Colors.goldSoft,
    marginTop: 2,
  },
});
