import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Container } from '../../../../shared/ui/components/Container';
import { Title, Body, Subtitle } from '../../../../shared/ui/components/Text';
import { Card } from '../../../../shared/ui/components/Card';
import { Loader } from '../../../../shared/ui/components/Loader';
import { ErrorView } from '../../../../shared/ui/components/ErrorView';
import { PokemonAvatar } from './PokemonAvatar';
import { Spacer } from '../../../../shared/ui/components/Spacer';
import { useAsync } from '../../../../shared/ui/hooks/useAsync';
import { getPokemonById } from '../../data/pokeApi';

type PokemonDetailsProps = {
  id: number;
  name: string;
  image: string;
}
export const PokemonDetails: React.FC<PokemonDetailsProps> = ({ id, name, image }) => {

  const { data, loading, error, reload } = useAsync((signal) => getPokemonById(signal, id), [id]);
  // The reason you pass signal into getPokemonById
  // Because useAsync is deliberately decoupled from fetch.
  // It provides a cancellation token (AbortSignal) but leaves it to your async function to decide how (or whether) to use it

  if (loading && !data) return <Loader />;
  if (error) return <ErrorView onRetry={reload} />; //should pass error message

  const detail = data!; // detail is treated as PokemonDetail, not PokemonDetail | null
  const niceImg =
    detail?.sprites?.other?.['official-artwork']?.front_default || image;

  return (
    <Container scroll>
      <Title style={{ textTransform: 'capitalize' }}>{name}</Title>
      <Subtitle>#{String(id).padStart(3, '0')}</Subtitle>
      <Spacer h={16} />
      <Card style={styles.center}>
        <PokemonAvatar uri={niceImg} size={180} sharedTag={`pokemon-${id}`} />
      </Card>

      <Spacer h={16} />
      <Card>
        <Title style={styles.section}>Stats</Title>
        {detail.stats.map((s) => (
          <Row key={s.stat.name} label={s.stat.name} value={String(s.base_stat)} />
        ))}
      </Card>

      <Spacer h={16} />
      <Card>
        <Title style={styles.section}>Info</Title>
        <Row label="Height" value={`${detail.height}`} />
        <Row label="Weight" value={`${detail.weight}`} />
        <Row label="Types" value={detail.types.map((t) => t.type.name).join(', ')} />
        <Row label="Abilities" value={detail.abilities.map((a) => a.ability.name).join(', ')} />
      </Card>
      <Spacer h={36} />
    </Container>
  );
};

const Row: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <View style={styles.row}>
    <Body style={styles.label}>{label}</Body>
    <Body style={styles.value}>{value}</Body>
  </View>
);

const styles = StyleSheet.create({
  center: { alignItems: 'center' },
  section: { fontSize: 16, marginBottom: 8 },
  row: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 6 },
  label: { opacity: 0.8, textTransform: 'capitalize' },
  value: { fontWeight: '600', textTransform: 'capitalize', maxWidth: '50%', textAlign: 'right' },
});
