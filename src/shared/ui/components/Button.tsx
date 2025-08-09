import React from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { theme } from '../../../app/theme';

export const Button: React.FC<{ label: string; onPress: () => void; disabled?: boolean }> = ({
  label,
  onPress,
  disabled,
}) => (
  <Pressable
    onPress={onPress}
    disabled={disabled}
    style={({ pressed }) => [styles.btn, pressed && styles.pressed, disabled && styles.disabled]}
  >
    <Text style={styles.label}>{label}</Text>
  </Pressable>
);

const styles = StyleSheet.create({
  btn: {
    backgroundColor: theme.colors.primary,
    marginHorizontal: theme.spacing(2),
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: theme.radius.m,
    alignItems: 'center',
  },
  label: { color: '#0a0a0a', fontWeight: '700' },
  pressed: { opacity: 0.85 },
  disabled: { opacity: 0.5 },
});
