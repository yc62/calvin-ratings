import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';

type IconName = ComponentProps<typeof Ionicons>['name'];

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  onSubmit?: () => void;
  placeholder?: string;
  /** Icon before the text (default a magnifier). */
  icon?: IconName;
  /** The keyboard's action key: send for questions, search for filtering. */
  returnKeyType?: 'send' | 'search';
}

/**
 * The "Ask Calvin" search input on the home screen. A text field with a
 * magnifier icon; pressing the keyboard's send key triggers onSubmit.
 *
 * @param value - The current input text.
 * @param onChangeText - Called with new text as the user types.
 * @param onSubmit - Optional handler called when the user submits (presses send).
 * @param placeholder - Placeholder text shown when the field is empty.
 * @param icon - Icon shown before the text (default a magnifier).
 * @param returnKeyType - The keyboard's action key (default send).
 */
export function SearchBar({
  value,
  onChangeText,
  onSubmit,
  placeholder = 'Ask Calvin Ratings',
  icon = 'search-outline',
  returnKeyType = 'send',
}: SearchBarProps) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={18} color={Colors.textSecondary} />
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={Colors.textMuted}
        style={styles.input}
        // The keyboard's action key submits the query.
        returnKeyType={returnKeyType}
        onSubmitEditing={onSubmit}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  input: {
    flex: 1,
    fontFamily: Typography.medium,
    fontSize: 14,
    color: Colors.textPrimary,
    padding: 0,
  },
});
