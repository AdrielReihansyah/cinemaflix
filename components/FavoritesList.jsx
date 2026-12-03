"use client";

import Link from "next/link";
import MovieCard from "./MovieCard";
import { useFavorites } from "./FavoritesProvider";

// Menampilkan film favorit. Daftar semua film dikirim dari Server Component lewat props,
// lalu disaring berdasarkan id yang tersimpan di FavoritesProvider.
export default function FavoritesList({ movies }) {
  const { favoriteIds, isReady, clearFavorites } = useFavorites();
  const favoriteMovies = movies.filter((movie) => favoriteIds.includes(movie.id));

  // Selama localStorage belum terbaca, tampilkan placeholder agar tidak berkedip.
  if (!isReady) {
    return <div className="h-64 animate-pulse rounded-3xl bg-surface/60" />;
  }

  if (favoriteMovies.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-white/15 bg-surface/50 px-6 py-20 text-center">
        <p className="text-xl font-bold text-white">Belum ada favorit</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-stone-400">
          Tekan ikon hati pada film atau anime yang kamu suka, dan semuanya akan muncul di sini.
        </p>
        <Link
          href="/catalog"
          className="mt-8 inline-block rounded-lg bg-accent px-7 py-3 text-sm font-semibold text-white transition hover:bg-accent/85"
        >
          Jelajahi Katalog
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-stone-400">
          <span className="font-semibold text-white">{favoriteMovies.length}</span> judul favorit
        </p>
        <button
          type="button"
          onClick={clearFavorites}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-stone-300 transition hover:border-rose-500/50 hover:text-rose-300"
        >
          Hapus semua
        </button>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {favoriteMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

