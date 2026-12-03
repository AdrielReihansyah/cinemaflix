"use client";

import { useState } from "react";

// Poster menampilkan gambar asli (movie.poster) dengan gradient sebagai fallback.
// Gambar TIDAK pernah disembunyikan: SSR langsung merender <img>, jadi tampil
// bahkan sebelum JS jalan. Fade-in hanya efek bonus saat gambar selesai dimuat.
export default function Poster({ movie, size = "md", className = "", eager = false }) {
  const [from, to] = movie.colors;
  const [loaded, setLoaded] = useState(false);
  const titleSize = size === "lg" ? "text-3xl sm:text-4xl" : "text-base sm:text-lg";

  return (
    <div
      role="img"
      aria-label={`Poster ${movie.title}`}
      className={`relative isolate overflow-hidden ${className}`}
      style={{ backgroundImage: `linear-gradient(155deg, ${from} 0%, ${to} 100%)` }}
    >
      {movie.poster && (
        <img
          src={movie.poster}
          alt=""
          loading={eager ? "eager" : "lazy"}
          onLoad={() => setLoaded(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? "opacity-100" : ""}`}
        />
      )}
      <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/10 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70">
          {movie.type}
        </p>
        <p className={`mt-1 font-semibold leading-tight text-white ${titleSize}`}>{movie.title}</p>
      </div>
    </div>
  );
}