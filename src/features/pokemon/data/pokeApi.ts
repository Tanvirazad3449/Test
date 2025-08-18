const BASE = 'https://pokeapi.co/api/v2';

export async function getPokemonList(signal: AbortSignal, page = 1, limit = 20) {
  const offset = page * limit;
  const res = await fetch(`${BASE}/pokemon?limit=${limit}&offset=${offset}`, { signal });
  if (!res.ok) throw new Error('Failed to load list');
  const json = await res.json() as {
    count: number;
    results: { name: string; url: string }[];
  };
  
  const items = json.results.map((r) => {
    const m = r.url.match(/\/pokemon\/(\d+)\//);
    // Looks for a URL segment like /pokemon/25/
    const id = m ? Number(m[1]) : 0;
    const image = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
    return { id, name: r.name, image };
  });

  return { count: json.count, items };
}

export async function getPokemonById(signal: AbortSignal, id: number) {
  const res = await fetch(`${BASE}/pokemon/${id}`, { signal });
  if (!res.ok) throw new Error('Not found');
  return (await res.json()) as import('../domain/types').PokemonDetail;
  //Parse the response body as JSON and then tell TypeScript to treat it as a PokemonDetail object from ../domain/types
}

export async function getPokemonByName(signal: AbortSignal, name: string) {
  const res = await fetch(`${BASE}/pokemon/${name.toLowerCase()}`, { signal });
  if (!res.ok) throw new Error('Not found');
  return (await res.json()) as import('../domain/types').PokemonDetail;
}

export async function getPokemonCount(signal: AbortSignal) {
  const res = await fetch(`${BASE}/pokemon?limit=1`, { signal });
  if (!res.ok) throw new Error('Failed to get count');
  const json = await res.json();
  return json.count as number;
}

export function randomInt(min: number, max: number) {
  'worklet'; 
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
