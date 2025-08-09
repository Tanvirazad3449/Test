import React from 'react';
import { View, StyleSheet, ViewProps } from 'react-native';
import { theme } from '../../../app/theme';

export const Card: React.FC<ViewProps> = ({ style, ...p }) => (
  <View {...p} style={[styles.card, style]} />
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.l,
    padding: theme.spacing(2),
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
});
