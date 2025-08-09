import React, { useEffect, useState } from 'react';
import { FlatList, RefreshControl } from 'react-native';
import { Container } from '../../../../shared/ui/components/Container';
import { Title, Subtitle } from '../../../../shared/ui/components/Text';
import { Spacer } from '../../../../shared/ui/components/Spacer';
import { Loader } from '../../../../shared/ui/components/Loader';
import { ErrorView } from '../../../../shared/ui/components/ErrorView';
import { useAsync } from '../../../../shared/ui/hooks/useAsync';
import { getPokemonList } from '../../data/pokeApi';
import { PokemonCard } from '../components/PokemonCard';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../../../app/AppNavigator';
import { PokemonListItem } from '../../domain/types';

export const ListScreen: React.FC = () => {
  const [page, setPage] = useState(1);
  const { data, loading, error, reload } = useAsync(
    (signal) => getPokemonList(signal, page, 20),
    [page]
  );
  const [items, setItems] = useState<PokemonListItem[]>([]);
  // the purpose of using a local items state is to facilitate the infinite scroll behaviour, 
  // I did not want to change the nature of fetch operation

  useEffect(() => {
    if (!data || items.length === page * 20) return;
    setItems((prev) => (page === 1 ? data.items : [...prev, ...data.items]));
  }, [data]);


  const nav = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  if (loading && !data) return <Loader />;
  if (error) return <ErrorView onRetry={reload} />;

  return (
    <Container>
      <Title>Pokédex</Title>
      <Subtitle>Showing {items?.length || 0} pokémon</Subtitle>
      <Spacer h={12} />
      <FlatList
        data={items}
        keyExtractor={(it) => String(it.id)}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PokemonCard
            id={item.id}
            name={item.name}
            image={item.image}
            listItemView
            onPress={() => nav.navigate('Detail', { id: item.id, name: item.name, image: item.image })}
          />
        )}
        onEndReachedThreshold={1}
        onEndReached={() => {
          if ((data?.items?.length ?? 0) > 0) setPage((p) => p + 1);
        }}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={reload} />}
      />
    </Container>
  );
};
