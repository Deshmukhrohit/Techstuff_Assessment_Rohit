// app/poke/page.tsx
"use client";
import React, { useEffect, useState } from "react";
import { PokemonListResult } from "../type/pokemon";
import { fetchPokemonPage } from "../lib/api";
import PokemonTable from "../components/PokemonTable";
import Pagination from "../components/Pagination";
import PokemonDetails from "../components/PokemonDetails";

const PER_PAGE = 10;

export default function PokePage() {
  const [page, setPage] = useState(1);
  const [list, setList] = useState<PokemonListResult[]>([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPokemonUrl, setSelectedPokemonUrl] = useState<string | undefined>();

  const offset = (page - 1) * PER_PAGE;

  useEffect(() => {
    let cancelled = false;
    (async () => {
      setIsLoading(true);
      setError(null);
      setList([]);
      try {
        const data = await fetchPokemonPage(offset, PER_PAGE);
        if (!cancelled) {
          setList(data.results);
          setTotal(data.count);
        }
      } catch (e: any) {
        if (!cancelled) setError(e.message || "Failed to load Pokémon list");
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [page, offset]);

  function handlePrev() {
    setPage(p => Math.max(1, p - 1));
    setSelectedPokemonUrl(undefined);
  }
  function handleNext() {
    const totalPages = Math.ceil(total / PER_PAGE) || 1;
    setPage(p => Math.min(totalPages, p + 1));
    setSelectedPokemonUrl(undefined);
  }

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Pokémon Data Explorer</h1>

        <div className="grid grid-cols-3 gap-6">
          <div className="col-span-2">
            <PokemonTable
              items={list}
              onSelect={p => setSelectedPokemonUrl(p.url)}
              startIndex={offset + 1}
              isLoading={isLoading}
            />
            <div className="mt-2">
              {error && <div className="text-red-600 text-sm">{error}</div>}
              <Pagination
                page={page}
                perPage={PER_PAGE}
                totalCount={total}
                onPrev={handlePrev}
                onNext={handleNext}
                isLoading={isLoading}
              />
            </div>
          </div>

          <div className="col-span-1">
            <div className="sticky top-6">
              <div className="text-sm text-gray-600 mb-2">Details</div>
              <div className="h-[560px] text-black">
                <PokemonDetails pokemonUrl={selectedPokemonUrl} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
