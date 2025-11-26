import { PokemonDetail, PokemonListResponse } from "../type/pokemon";


const BASE = "https://pokeapi.co/api/v2";

export async function fetchPokemonPage(offset = 0, limit = 10): Promise<PokemonListResponse> {
  const url = `${BASE}/pokemon?offset=${offset}&limit=${limit}`;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed fetching pokemon list: ${res.status} ${text}`);
  }
  return res.json();
}

export async function fetchPokemonDetail(urlOrId: string | number): Promise<PokemonDetail> {
  const url = typeof urlOrId === "number" ? `${BASE}/pokemon/${urlOrId}` : urlOrId;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed fetching pokemon detail: ${res.status} ${text}`);
  }
  return res.json();
}

export async function fetchType(urlOrId: string | number) {
  const url = typeof urlOrId === "number" ? `${BASE}/type/${urlOrId}` : urlOrId;
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed fetching type: ${res.status} ${text}`);
  }
  return res.json();
}
