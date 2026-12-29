import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, Text } from 'react-native';

import { PressableScale } from '@/components/pressable-scale';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

type IconName = ComponentProps<typeof Ionicons>['name'];

type Variant = 'primary' | 'outline' | 'ghost' | 'dangerGhost';

interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  icon?: IconName;
  disabled?: boolean;
}

const TEXT_COLORS: Record<Variant, string> = {
  primary: Colors.white,
  outline: Colors.maroon,
  ghost: Colors.textSecondary,
  // For destructive actions that shouldn't compete with the rest of the page.
  dangerGhost: Colors.danger,
};

export function ActionButton({ label, onPress, variant = 'primary', icon, disabled }: ActionButtonProps) {
  return (
    <PressableScale
      accessibilityRole="button"
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && !disabled && styles.pressed,
        disabled && styles.disabled,
      ]}>
      {icon ? <Ionicons name={icon} size={16} color={TEXT_COLORS[variant]} /> : null}
      <Text style={[styles.label, { color: TEXT_COLORS[variant] }]}>{label}</Text>
    </PressableScale>
  );
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  primary: {
    backgroundColor: Colors.maroon,
  },
  outline: {
    borderWidth: 1,
    borderColor: Colors.maroon,
    backgroundColor: Colors.surface,
  },
  ghost: {
    paddingVertical: 8,
  },
  dangerGhost: {
    paddingVertical: 12,
  },
  label: {
    fontFamily: Typography.semiBold,
    fontSize: 14,
  },
  pressed: {
    opacity: 0.75,
  },
  disabled: {
    opacity: 0.4,
  },
});
