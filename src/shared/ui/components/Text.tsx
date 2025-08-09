import React from 'react';
import { Text as RNText, TextProps, StyleSheet } from 'react-native';
import { theme } from '../../../app/theme';

export const Title: React.FC<TextProps> = ({ style, ...p }) => (
  <RNText {...p} style={[styles.title, style]} />
);
export const Subtitle: React.FC<TextProps> = ({ style, ...p }) => (
  <RNText {...p} style={[styles.subtitle, style]} />
);
export const Body: React.FC<TextProps> = ({ style, ...p }) => (
  <RNText {...p} style={[styles.body, style]} />
);

const styles = StyleSheet.create({
  title: { color: theme.colors.text, fontSize: 24, fontWeight: '700' },
  subtitle: { color: theme.colors.subtext, fontSize: 14 },
  body: { color: theme.colors.text, fontSize: 16 },
});
