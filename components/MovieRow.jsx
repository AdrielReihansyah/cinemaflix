import Link from "next/link";
import MovieCard from "./MovieCard";

// Section reusable untuk Home (Trending Movies, Popular Anime).
export default function MovieRow({ title, subtitle, movies }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">{title}</h2>
          <p className="mt-1 text-sm text-stone-400">{subtitle}</p>
        </div>
        <Link href="/catalog" className="shrink-0 text-sm font-medium text-accent transition hover:text-white">
          Lihat semua →
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}

