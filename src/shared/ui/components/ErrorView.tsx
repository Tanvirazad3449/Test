import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Body } from './Text';
import { Button } from './Button';
import { theme } from '../../../app/theme';

export const ErrorView: React.FC<{ message?: string; onRetry?: () => void }> = ({
  message = 'Something went wrong.',
  onRetry,
}) => (
  <View style={styles.root}>
    <Body style={{ marginBottom: 12 }}>{message}</Body>
    {onRetry ? <Button label="Retry" onPress={onRetry} /> : null}
  </View>
);

const styles = StyleSheet.create({
  root: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.bg },
});
