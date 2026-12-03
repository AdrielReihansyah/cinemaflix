"use client";

import Link from "next/link";
import Poster from "./Poster";

// Hero besar di Home untuk menampilkan featured movie.
export default function Hero({ movie }) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      {/* Backdrop: gambar dunia film sebagai satu-satunya elemen kaya. Scrim murni fungsi keterbacaan, bukan dekorasi. */}
      <div
        className="absolute inset-0 -z-20 bg-cover bg-center bg-no-repeat animate-backdrop-in"
        style={{ backgroundImage: `url(${movie.backdrop || movie.poster})` }}
        aria-hidden="true"
      />
      {/* Scrim: gelap di kiri tempat teks duduk, memudar ke kanan agar gambar terlihat */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to right, rgb(12 10 9 / 0.97) 0%, rgb(12 10 9 / 0.88) 35%, rgb(12 10 9 / 0.45) 70%, rgb(12 10 9 / 0.15) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Fade bawah menyatu ke body agar transisi ke section berikutnya mulus */}
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-24"
        style={{ background: "linear-gradient(to top, #0c0a09, transparent)" }}
        aria-hidden="true"
      />
      <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-12 px-4 pb-20 pt-14 sm:px-6 md:grid-cols-[1.3fr_1fr] lg:px-8 lg:pt-24">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-1.5 text-xs font-semibold text-accent">
            <span className="size-1.5 rounded-full bg-accent" /> Featured Movie
          </span>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            {movie.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-stone-300">
            <span className="font-bold text-amber-200">★ {movie.rating.toFixed(1)}</span>
            <span>{movie.year}</span>
            <span>{movie.length}</span>
            <span className="rounded-md border border-white/15 px-2 py-0.5 text-xs">{movie.genres[0]}</span>
          </div>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-stone-300 sm:text-lg">
            {movie.synopsis}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/catalog"
              className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/85"
            >
              Explore Catalog
            </Link>
            <Link
              href={`/catalog/${movie.id}`}
              className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-stone-200 transition hover:border-white/30 hover:bg-white/5"
            >
              Lihat Detail
            </Link>
          </div>
        </div>

        <div className="mx-auto hidden w-full max-w-xs animate-fade-up md:block">
          <Link href={`/catalog/${movie.id}`} className="block">
            <Poster
              movie={movie}
              size="lg"
              eager
              className="aspect-2/3 rounded-2xl ring-1 ring-white/10 transition duration-300 group-hover:ring-accent/60"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}