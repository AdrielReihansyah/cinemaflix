import { Suspense } from "react";
import CatalogExplorer from "@/components/CatalogExplorer";
import { movies } from "@/data/movies";

export const metadata = {
  title: "Catalog",
  description: "Cari dan filter seluruh film dan anime di CinemaFlix.",
};

// Halaman ini Server Component; bagian interaktif (search & filter) ada di CatalogExplorer.
export default function CatalogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Catalog</h1>
      <p className="mb-10 mt-3 max-w-2xl text-stone-400">
        Temukan film dan anime favoritmu. Gunakan pencarian atau filter kategori untuk menyaring daftar.
      </p>
      <Suspense>
        <CatalogExplorer movies={movies} />
      </Suspense>
    </div>
  );
}

