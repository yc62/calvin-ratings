import { StyleSheet, Text, View } from 'react-native';

import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

interface ProfileCardProps {
  name: string;
  email: string;
}

/**
 * The user's profile card on the profile screen. Shows a circular avatar
 * with the user's initials, next to their name and email.
 *
 * @param name - The user's display name (used to derive the initials).
 * @param email - The user's email shown under the name.
 */
export function ProfileCard({ name, email }: ProfileCardProps) {
  // Derive up to 2 uppercase initials from the name (e.g. "Calvin Student"
  // -> "CS") for the avatar.
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{initials}</Text>
      </View>
      <View style={styles.text}>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.maroon,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  text: {
    flex: 1,
    gap: 4,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontFamily: Typography.semiBold,
    fontSize: 20,
    color: Colors.maroonDark,
  },
  name: {
    fontFamily: Typography.semiBold,
    fontSize: 18,
    color: Colors.white,
  },
  email: {
    fontFamily: Typography.medium,
    fontSize: 13,
    color: Colors.goldSoft,
  },
});
