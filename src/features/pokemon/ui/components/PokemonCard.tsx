import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Card } from '../../../../shared/ui/components/Card';
import { Title, Subtitle } from '../../../../shared/ui/components/Text';
import { PokemonAvatar } from './PokemonAvatar';
import { theme } from '../../../../app/theme';

export const PokemonCard: React.FC<{
  id: number; name: string; image: string; listItemView?: boolean; onPress?: () => void; 
}> = ({ id, name, image, listItemView = false, onPress }) => (
  <Pressable onPress={onPress}>
    <Card style={listItemView ? styles.row : styles.col}>
      <PokemonAvatar uri={image} size={listItemView ? 56 : 128} sharedTag={`pokemon-${id}`} />
      <View style={{ marginLeft: 12 }}>
        <Title style={{ fontSize: 18, textTransform: 'capitalize' }}>{name}</Title>
        <Subtitle style={{textAlign: listItemView ? 'left' : 'center'}}>#{id}</Subtitle>
      </View>
    </Card>
  </Pressable>
);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing(1),
  },
  col: {
    alignItems: 'center',
    marginBottom: theme.spacing(1),
  }
});
