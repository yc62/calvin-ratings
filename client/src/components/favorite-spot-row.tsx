import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { PressableScale } from '@/components/pressable-scale';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

interface FavoriteSpotRowProps {
  name: string;
  onRemove: () => void;
}

/**
 * A single row in the pinned favorite spots list on the profile screen.
 * Shows the spot's name and a remove button.
 *
 * @param name - The resolved name of the favorited space.
 * @param onRemove - Called when the remove button is tapped.
 */
export function FavoriteSpotRow({ name, onRemove }: FavoriteSpotRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.name}>{name}</Text>
      {/* Remove button; hitSlop enlarges its tap target. */}
      <PressableScale onPress={onRemove} hitSlop={8} accessibilityRole="button" accessibilityLabel={`Unpin ${name}`}>
        <Ionicons name="close" size={18} color={Colors.textSecondary} />
      </PressableScale>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    // Lines the name up with the building's name above it.
    paddingLeft: 26,
  },
  name: {
    flex: 1,
    fontFamily: Typography.medium,
    fontSize: 14,
    color: Colors.textPrimary,
  },
});
