"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import MovieCard from "./MovieCard";
import SearchFilter from "./SearchFilter";

// Client Component yang menyimpan state pencarian dan filter kategori.
// Data `movies` dikirim dari Server Component (app/catalog/page.js) lewat props.
export default function CatalogExplorer({ movies }) {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState(searchParams.get("category") ?? "All");

  const keyword = query.trim().toLowerCase();

  // Nilai turunan (derived value): dihitung ulang setiap render dari state,
  // jadi tidak perlu state tambahan untuk hasil filter.
  const filteredMovies = movies.filter((movie) => {
    const matchesCategory = category === "All" || movie.type === category;
    const matchesQuery =
      keyword === "" ||
      movie.title.toLowerCase().includes(keyword) ||
      movie.creator.toLowerCase().includes(keyword) ||
      movie.genres.some((genre) => genre.toLowerCase().includes(keyword));
    return matchesCategory && matchesQuery;
  });

  function resetFilters() {
    setQuery("");
    setCategory("All");
  }

  return (
    <div>
      <SearchFilter
        query={query}
        onQueryChange={setQuery}
        category={category}
        onCategoryChange={setCategory}
      />

      <p className="mt-6 text-sm text-stone-400" aria-live="polite">
        Menampilkan <span className="font-semibold text-white">{filteredMovies.length}</span> dari {movies.length} judul
      </p>

      {filteredMovies.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="mt-10 rounded-3xl border border-dashed border-white/15 bg-surface/50 px-6 py-16 text-center">
          <p className="text-lg font-semibold text-white">Tidak ada judul yang cocok</p>
          <p className="mt-2 text-sm text-stone-400">Coba kata kunci lain atau ubah kategori.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 rounded-full bg-white/10 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            Reset filter
          </button>
        </div>
      )}
    </div>
  );
}

