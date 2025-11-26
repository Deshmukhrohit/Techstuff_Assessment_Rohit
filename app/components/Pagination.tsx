// components/Pagination.tsx
"use client";
import React from "react";

type Props = {
  page: number;
  perPage: number;
  totalCount: number;
  onPrev: () => void;
  onNext: () => void;
  isLoading?: boolean;
};

export default function Pagination({ page, perPage, totalCount, onPrev, onNext, isLoading }: Props) {
  const totalPages = Math.ceil(totalCount / perPage) || 1;
  return (
    <div className="flex items-center justify-between mt-4">
      <div className="text-sm text-gray-600">
        Page {page} of {totalPages} — {totalCount} Pokémon
      </div>
      <div className="space-x-2 text-black">
        <button
          onClick={onPrev}
          disabled={page <= 1 || !!isLoading}
          className="px-3 py-1 rounded border disabled:opacity-50"
        >
          Previous
        </button>
        <button
          onClick={onNext}
          disabled={page >= totalPages || !!isLoading}
          className="px-3 py-1 rounded border disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
