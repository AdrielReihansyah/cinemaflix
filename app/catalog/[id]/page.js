import Link from "next/link";
import { notFound } from "next/navigation";
import FavoriteButton from "@/components/FavoriteButton";
import MovieCard from "@/components/MovieCard";
import Poster from "@/components/Poster";
import { getMovieById, getRelatedMovies, movies } from "@/data/movies";

// Membuat halaman statis untuk setiap id saat build.
export function generateStaticParams() {
  return movies.map((movie) => ({ id: movie.id }));
}

// Next.js 16: `params` adalah Promise, jadi WAJIB di-await.
export async function generateMetadata({ params }) {
  const { id } = await params;
  const movie = getMovieById(id);

  if (!movie) return { title: "Tidak ditemukan" };
  return { title: movie.title, description: movie.synopsis };
}

export default async function MovieDetailPage({ params }) {
  const { id } = await params;
  const movie = getMovieById(id);

  // Jika id tidak ada di data, tampilkan app/not-found.js.
  if (!movie) notFound();

  const relatedMovies = getRelatedMovies(movie);
  const [from, to] = movie.colors;
  const creatorLabel = movie.type === "Anime" ? "Studio" : "Sutradara";

  const facts = [
    { label: "Kategori", value: movie.type },
    { label: creatorLabel, value: movie.creator },
    { label: "Tahun", value: movie.year },
    { label: movie.type === "Anime" ? "Durasi / Episode" : "Durasi", value: movie.length },
  ];

  return (
    <div className="border-b border-white/10 bg-surface/40">
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-8 sm:px-6 lg:px-8">
        <div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-stone-200 transition hover:bg-white/10"
          >
            ← Kembali ke Katalog
          </Link>

          <div className="mt-8 grid gap-10 md:grid-cols-[280px_1fr] lg:grid-cols-[320px_1fr]">
            <Poster
              movie={movie}
              size="lg"
              className="mx-auto aspect-2/3 w-full max-w-xs rounded-2xl ring-1 ring-white/20"
            />

            <div className="animate-fade-up">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                  {movie.type}
                </span>
                <span className="rounded-full bg-black/30 px-3 py-1 text-sm font-bold text-amber-200">
                  ★ {movie.rating.toFixed(1)}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
                {movie.title}
              </h1>
              <p className="mt-3 text-lg text-stone-300">{movie.tagline}</p>

              <ul className="mt-5 flex flex-wrap gap-2">
                {movie.genres.map((genre) => (
                  <li key={genre} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-stone-200">
                    {genre}
                  </li>
                ))}
              </ul>

              <p className="mt-6 max-w-2xl leading-relaxed text-stone-300">{movie.synopsis}</p>

              <dl className="mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4">
                {facts.map((fact) => (
                  <div key={fact.label} className="rounded-xl border border-white/10 bg-black/25 p-4">
                    <dt className="text-[11px] font-medium uppercase tracking-wide text-stone-500">{fact.label}</dt>
                    <dd className="mt-1 text-sm font-semibold text-white">{fact.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8">
                <FavoriteButton movieId={movie.id} variant="full" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {relatedMovies.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
          <h2 className="mb-6 text-2xl font-extrabold text-white">Mungkin kamu suka</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4">
            {relatedMovies.map((item) => (
              <MovieCard key={item.id} movie={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

