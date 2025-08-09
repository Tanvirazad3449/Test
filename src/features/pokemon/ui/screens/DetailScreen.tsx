import React from 'react';
import { useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { RootStackParamList } from '../../../../app/AppNavigator';
import { PokemonDetails } from '../components/PokemonDetails';

export const DetailScreen: React.FC = () => {
  const route = useRoute<RouteProp<RootStackParamList, 'Detail'>>();
  const { id, name, image } = route.params;

  return (
    <PokemonDetails id={id}
      name={name}
      image={image}
    />
  );
};
