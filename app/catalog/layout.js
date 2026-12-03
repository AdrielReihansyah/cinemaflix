import Link from "next/link";
import { movies } from "@/data/movies";

// Nested Layout: berlaku untuk /catalog DAN /catalog/[id].
// Bar di bawah ini tetap tampil saat berpindah dari daftar katalog ke halaman detail.
export default function CatalogLayout({ children }) {
  const movieCount = movies.filter((item) => item.type === "Movie").length;
  const animeCount = movies.filter((item) => item.type === "Anime").length;

  return (
    <div>
      <div className="border-b border-white/10 bg-surface/70">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm sm:px-6 lg:px-8">
          <p className="text-stone-400">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <span className="mx-2 text-stone-600">/</span>
            <Link href="/catalog" className="font-semibold text-white">Catalog</Link>
          </p>
          <div className="flex items-center gap-2 text-xs">
            <Link
              href="/catalog?category=Movie"
              className="rounded-full bg-accent/15 px-3 py-1 font-semibold text-accent transition hover:bg-accent/30"
            >
              {movieCount} Movie
            </Link>
            <Link
              href="/catalog?category=Anime"
              className="rounded-full bg-electric/15 px-3 py-1 font-semibold text-electric transition hover:bg-electric/30"
            >
              {animeCount} Anime
            </Link>
            <Link href="/favorites" className="rounded-full border border-white/15 px-3 py-1 font-semibold text-stone-300 transition hover:bg-white/10">
              Favorites
            </Link>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
}

