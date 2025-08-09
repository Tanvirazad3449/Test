import React from 'react';
import { SafeAreaView, View, StyleSheet, ScrollView, ViewProps, Text } from 'react-native';
import { theme } from '../../../app/theme';

export const Container: React.FC<
  ViewProps & { scroll?: boolean; children: React.ReactNode }
> = ({ scroll, style, children, ...rest }) => {
  const content = (
    <View {...rest}>
      {children}
    </View>
  );
  if (scroll) {
    return (
      <SafeAreaView style={[styles.root, style]}>
        <ScrollView showsVerticalScrollIndicator={false}>{content}</ScrollView>
      </SafeAreaView>
    );
  }
  return <SafeAreaView style={[styles.root, style]}>{children}</SafeAreaView>;
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.colors.bg, paddingHorizontal: theme.spacing(2), paddingTop: theme.spacing(2) },
});
