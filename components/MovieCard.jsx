import Link from "next/link";
import FavoriteButton from "./FavoriteButton";
import Poster from "./Poster";

// Server Component. Bagian interaktif (tombol favorit) dipisah ke Client Component sendiri.
// Tombol favorit ditaruh DI LUAR <Link> agar tidak ada elemen interaktif bersarang.
export default function MovieCard({ movie }) {
  return (
    <article className="group relative">
      <Link href={`/catalog/${movie.id}`} className="block">
        <div className="relative">
          <Poster
            movie={movie}
            className="aspect-2/3 rounded-xl ring-1 ring-white/10 transition duration-300 group-hover:ring-accent/60"
          />
          <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-semibold text-amber-200">
            ★ {movie.rating.toFixed(1)}
          </span>
        </div>
        <div className="mt-3 px-1">
          <h3 className="truncate text-sm font-semibold text-white transition group-hover:text-accent">
            {movie.title}
          </h3>
          <p className="mt-0.5 text-xs text-stone-400">
            {movie.year} · {movie.type}
          </p>
        </div>
      </Link>
      <div className="absolute right-3 top-3">
        <FavoriteButton movieId={movie.id} />
      </div>
    </article>
  );
}

