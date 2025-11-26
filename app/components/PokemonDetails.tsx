// components/PokemonDetails.tsx
"use client";
import React, { useEffect, useState } from "react";
import { fetchPokemonDetail, fetchType } from "../lib/api";
import { PokemonDetail } from "../type/pokemon";

type Props = {
  pokemonUrl?: string;
};

export default function PokemonDetails({ pokemonUrl }: Props) {
  const [detail, setDetail] = useState<PokemonDetail | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTypeIdx, setActiveTypeIdx] = useState<number>(0);
  const [typeData, setTypeData] = useState<Record<string, any>>({});
  const [typeLoading, setTypeLoading] = useState(false);

  useEffect(() => {
    if (!pokemonUrl) {
      setDetail(null);
      setError(null);
      return;
    }
    let cancelled = false;
    (async () => {
      setLoading(true);
      setError(null);
      setDetail(null);
      try {
        const d = await fetchPokemonDetail(pokemonUrl);
        if (!cancelled) {
          setDetail(d);
          setActiveTypeIdx(0);
        }
      } catch (e: any) {
        if (!cancelled) setError(e.message || "Failed loading detail");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [pokemonUrl]);

  useEffect(() => {
    if (!detail || !detail.types || detail.types.length === 0) return;
    const typeUrl = detail.types[activeTypeIdx]?.type?.url;
    if (!typeUrl) return;
    if (typeData[typeUrl]) return; // cached
    let cancelled = false;
    (async () => {
      setTypeLoading(true);
      try {
        const t = await fetchType(typeUrl);
        if (!cancelled) setTypeData(prev => ({ ...prev, [typeUrl]: t }));
      } catch (e: any) {
        console.error("type fetch error", e);
      } finally {
        if (!cancelled) setTypeLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [detail, activeTypeIdx]);

  if (!pokemonUrl) {
    return (
      <div className="p-4 text-sm text-gray-600">
        Select a Pokémon from the list to view details.
      </div>
    );
  }

  if (loading) return <div className="p-4">Loading details...</div>;
  if (error) return <div className="p-4 text-red-600">Error: {error}</div>;
  if (!detail) return null;

  return (
    <div className="p-4 bg-white border rounded-md h-full flex flex-col">
      <div className="flex items-center gap-4">
        {detail.sprites?.front_default ? (
          <img src={detail.sprites.front_default} alt={detail.name} className="w-20 h-20" />
        ) : (
          <div className="w-20 h-20 bg-gray-100 flex items-center justify-center">No Image</div>
        )}
        <div>
          <h3 className="text-lg font-semibold capitalize">{detail.name}</h3>
          <div className="text-sm text-gray-600">ID: {detail.id}</div>
        </div>
      </div>

      <div className="mt-4 flex-1 flex gap-4">
        <div className="w-1/3">
          <h4 className="font-medium text-sm mb-2">Stats</h4>
          <ul className="text-sm space-y-1">
            {detail.stats.map(s => (
              <li key={s.stat.name} className="flex justify-between">
                <span className="capitalize">{s.stat.name}</span>
                <span>{s.base_stat}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h4 className="font-medium text-sm">Types</h4>
            <div className="text-xs text-gray-500">{detail.types.length} types</div>
          </div>

          {/* Tabs */}
          <div className="mt-2 flex gap-2">
            {detail.types.map((t, idx) => (
              <button
                key={t.type.name}
                onClick={() => setActiveTypeIdx(idx)}
                className={`px-3 py-1 rounded text-sm border ${
                  idx === activeTypeIdx ? "bg-indigo-600 text-white" : "bg-white text-gray-700"
                }`}
              >
                {t.type.name}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="mt-4">
            {typeLoading ? (
              <div className="text-sm">Loading type info...</div>
            ) : (
              (() => {
                const typeUrl = detail.types[activeTypeIdx]?.type?.url;
                const t = typeData[typeUrl || ""] as any;
                return (
                  <div>
                    <div className="text-sm text-gray-600 mb-2">
                      <b>Type:</b> {detail.types[activeTypeIdx]?.type?.name}
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div className="p-2 border rounded">
                        <div className="text-xs text-gray-500">Game Indices</div>
                        <div className="text-lg font-medium">
                          {detail.game_indices?.length ?? 0}
                        </div>
                      </div>

                      <div className="p-2 border rounded">
                        <div className="text-xs text-gray-500">Total Moves (all)</div>
                        <div className="text-lg font-medium">{detail.moves?.length ?? 0}</div>
                      </div>

                      <div className="p-2 border rounded col-span-2">
                        <div className="text-xs text-gray-500">Type-specific details (from type endpoint)</div>
                        {t ? (
                          <div className="mt-2 text-sm">
                            <div>Damage relations summary:</div>
                            <ul className="list-disc pl-5 text-sm">
                              {t.damage_relations?.double_damage_from?.map((x: any) => (
                                <li key={x.name} className="capitalize">{x.name}</li>
                              )) ?? <li className="text-gray-500">No data</li>}
                            </ul>
                            <div className="mt-2 text-xs text-gray-500">Pokemon count for this type: {t.pokemon?.length ?? 0}</div>
                          </div>
                        ) : (
                          <div className="text-sm text-gray-500 mt-2">No extra type info cached yet.</div>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
