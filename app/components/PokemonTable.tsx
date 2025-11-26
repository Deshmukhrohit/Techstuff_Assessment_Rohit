// components/PokemonTable.tsx
"use client";
import React from "react";
import { PokemonListResult } from "../type/pokemon";


type Props = {
  items: PokemonListResult[];
  onSelect: (p: PokemonListResult, index: number) => void;
  startIndex?: number;
  isLoading?: boolean;
};

export default function PokemonTable({ items, onSelect, startIndex = 1, isLoading }: Props) {
  return (
    <div className="overflow-auto border rounded-md bg-white">
      <table className="min-w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-2 text-left text-xs font-medium text-gray-500">Sr. Number</th>
            <th className="p-2 text-left text-xs font-medium text-gray-500">Poke Name</th>
          </tr>
        </thead>
        <tbody>
          {isLoading ? (
            <tr>
              <td colSpan={2} className="p-6 text-center text-sm text-gray-500">
                Loading...
              </td>
            </tr>
          ) : items.length === 0 ? (
            <tr>
              <td colSpan={2} className="p-6 text-center text-sm text-gray-500">
                No Pokémon found.
              </td>
            </tr>
          ) : (
            items.map((p, i) => (
              <tr key={p.name} className="border-t hover:bg-gray-50">
                <td className="p-2 text-sm text-black">{startIndex + i}</td>
                <td className="p-2 text-sm">
                  <button
                    className="text-black hover:underline"
                    onClick={() => onSelect(p, startIndex + i)}
                    aria-label={`View ${p.name}`}
                  >
                    {p.name}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
