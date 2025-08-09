import React from 'react';
import { StyleSheet } from 'react-native';
import { RemoteImage } from '../../../../shared/ui/components/RemoteImage';

export const PokemonAvatar: React.FC<{ uri: string; size?: number; sharedTag?: string }> = ({
  uri,
  size = 64,
  sharedTag,
}) => (
  <RemoteImage
    source={{ uri }}
    style={[styles.img, { width: size, height: size }]}
    // Reanimated shared element (bonus): tag on both list & detail
    {...(sharedTag ? { sharedTransitionTag: sharedTag as any } : {})}
  />
);

const styles = StyleSheet.create({
  img: { borderRadius: 12 },
});
