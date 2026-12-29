import { Image, type ImageProps } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { CapacityMeter } from '@/components/capacity-meter';
import { OpenStatusBadge } from '@/components/open-status-badge';
import { PressableScale } from '@/components/pressable-scale';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import type { BuildingStats } from '@/utils/buildings';
import type { OpenStatus } from '@/utils/hours';

interface LocationCardProps {
  stats: BuildingStats;
  name: string;
  subtitle?: string;
  image?: ImageProps['source'];
  width?: number | `${number}%`;
  onPress?: () => void;
  /** Whether the building is open now; shown as a tag on the photo. */
  openStatus?: OpenStatus;
}

/**
 * A compact building card used in the home screen's "Buildings on campus"
 * carousel. Shows the building's image, name,
 * combined rating, and a capacity meter, or "No ratings yet" when none
 * of its spaces have been rated. The whole card is tappable.
 *
 * @param stats - The building's combined rating and crowd level (see summarizeBuilding).
 * @param name - The building's name.
 * @param subtitle - Optional line under the name, e.g. "5 spaces".
 * @param image - The location's image source. Falls back to a placeholder
 *   showing the name when not provided.
 * @param width - Card width. Defaults to 220 (carousel); pass '100%' to fill
 *   the container (e.g. in a vertical list).
 * @param onPress - Optional handler called when the card is tapped.
 */
export function LocationCard({ stats, name, subtitle, image, width = 220, onPress, openStatus }: LocationCardProps) {
  const imageSource = image ?? { uri: `https://placehold.co/400x200?text=${encodeURIComponent(name)}` };

  // Unrated buildings report 0 stars and 0% busy, which isn't real data.
  const isRated = stats.overallRating > 0;

  return (
    // Slight opacity dim while pressed gives tactile feedback.
    <PressableScale
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={subtitle ? `${name}, ${subtitle}` : name}
      style={({ pressed }) => [styles.card, { width }, pressed && styles.pressed]}>
      <View>
        <Image source={imageSource} style={styles.image} contentFit="cover" />
        {openStatus ? (
          <View style={styles.statusTag}>
            <OpenStatusBadge status={openStatus} compact />
          </View>
        ) : null}
      </View>
      <View style={styles.body}>
        <View style={styles.titleRow}>
          {/* numberOfLines truncates long names to a single line. */}
          <Text style={styles.name} numberOfLines={1}>
            {name}
          </Text>
          {isRated ? (
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={12} color={Colors.gold} />
              <Text style={styles.ratingText}>{stats.overallRating.toFixed(1)}</Text>
            </View>
          ) : null}
        </View>
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
        {isRated ? (
          <CapacityMeter capacity={stats.crowdRating} />
        ) : (
          <View style={styles.unrated}>
            <CapacityMeter capacity={0} showLabel={false} />
            <Text style={styles.subtitle}>No ratings yet</Text>
          </View>
        )}
      </View>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    backgroundColor: Colors.surface,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pressed: {
    opacity: 0.85,
  },
  image: {
    width: '100%',
    height: 120,
    backgroundColor: Colors.surfaceAlt,
  },
  body: {
    padding: 12,
    gap: 8,
  },
  statusTag: {
    position: 'absolute',
    top: 8,
    left: 8,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  name: {
    flex: 1,
    fontFamily: Typography.semiBold,
    fontSize: 15,
    color: Colors.textPrimary,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontFamily: Typography.semiBold,
    fontSize: 12,
    fontVariant: ['tabular-nums'],
    color: Colors.textPrimary,
  },
  subtitle: {
    fontFamily: Typography.medium,
    fontSize: 12,
    color: Colors.textSecondary,
  },
  unrated: {
    // Matches the gap between CapacityMeter's bar and its labels.
    gap: 6,
  },
});
