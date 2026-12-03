"use client";

import { useFavorites } from "./FavoritesProvider";

// Tombol tambah/hapus favorit. Dipakai di kartu (variant "icon") dan halaman detail (variant "full").
export default function FavoriteButton({ movieId, variant = "icon" }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(movieId);

  const heart = (
    <svg
      viewBox="0 0 24 24"
      className={`size-5 transition ${active ? "fill-rose-500 stroke-rose-500" : "fill-none stroke-current"}`}
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M12 21s-7.5-4.6-9.5-9.3C1.2 8.5 3 5 6.4 5c2 0 3.6 1.1 4.6 2.7C12 6.1 13.6 5 15.6 5 19 5 20.8 8.5 21.5 11.7 19.5 16.4 12 21 12 21z" />
    </svg>
  );

  if (variant === "full") {
    return (
      <button
        type="button"
        onClick={() => toggleFavorite(movieId)}
        aria-pressed={active}
        className={`inline-flex items-center gap-2 rounded-lg border px-6 py-3 text-sm font-semibold transition ${
          active
            ? "border-rose-500/50 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20"
            : "border-white/15 text-white hover:bg-white/10"
        }`}
      >
        {heart}
        {active ? "Hapus dari Favorit" : "Tambah ke Favorit"}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(movieId)}
      aria-pressed={active}
      aria-label={active ? "Hapus dari favorit" : "Tambah ke favorit"}
      className="grid size-9 place-items-center rounded-full bg-black/50 text-white transition hover:bg-black/70"
    >
      {heart}
    </button>
  );
}

