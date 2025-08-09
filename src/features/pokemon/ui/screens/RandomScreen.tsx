import React, { useCallback, useEffect, useState } from 'react';
import { Container } from '../../../../shared/ui/components/Container';
import { Button } from '../../../../shared/ui/components/Button';
import { Loader } from '../../../../shared/ui/components/Loader';
import { ErrorView } from '../../../../shared/ui/components/ErrorView';
import { getPokemonById, getPokemonCount, randomInt } from '../../data/pokeApi';
import { useAsync } from '../../../../shared/ui/hooks/useAsync';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../../../app/AppNavigator';
import { PokemonDetails } from '../components/PokemonDetails';

export const RandomScreen: React.FC = () => {
  const [max, setMax] = useState<number>(1010); // fallback
  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  useEffect(() => {
    const controller = new AbortController();
    getPokemonCount(controller.signal).then(setMax).catch(() => { });
    return () => controller.abort();
  }, []);

  const [currentId, setCurrentId] = useState<number>(() => randomInt(1, max));
  const load = useCallback((signal: AbortSignal) => getPokemonById(signal, currentId), [currentId]);
  const { data, loading, error } = useAsync(load, [currentId]);

  const reroll = () => setCurrentId(randomInt(1, max));

  if (loading && !data) return <Loader />;
  if (error) return <ErrorView onRetry={() => setCurrentId(randomInt(1, max))} />;

  const img =
    data?.sprites?.other?.['official-artwork']?.front_default ||
    data?.sprites?.front_default ||
    '';

  const pokemon = {
    id: data?.id || 0,
    name: data?.name || "",
    image: img
  }
  return (
    <Container style={{ paddingHorizontal: 0 }}>
      <Button label="Next Random" onPress={reroll} />
      <PokemonDetails id={pokemon.id}
        name={pokemon.name}
        image={pokemon.image} />
    </Container>
  );
};
