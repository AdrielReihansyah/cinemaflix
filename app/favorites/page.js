import FavoritesList from "@/components/FavoritesList";
import { movies } from "@/data/movies";

export const metadata = {
  title: "Favorites",
  description: "Daftar film dan anime favoritmu.",
};

export default function FavoritesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">Favorites</h1>
      <p className="mb-10 mt-3 max-w-2xl text-stone-400">
        Koleksi pribadimu. Daftar ini tersimpan di browser, jadi tetap ada saat halaman dimuat ulang.
      </p>
      <FavoritesList movies={movies} />
    </div>
  );
}

