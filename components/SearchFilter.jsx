"use client";

const categories = ["All", "Movie", "Anime"];

// Komponen "controlled": nilai input dan kategori disimpan di parent (CatalogExplorer),
// komponen ini hanya menampilkan dan melaporkan perubahan lewat props.
export default function SearchFilter({ query, onQueryChange, category, onCategoryChange }) {
  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="relative w-full md:max-w-md">
        <svg
          viewBox="0 0 24 24"
          className="pointer-events-none absolute left-4 top-1/2 size-5 -transtone-y-1/2 fill-none stroke-stone-500"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Cari judul, genre, atau studio..."
          aria-label="Cari film atau anime"
          className="w-full rounded-full border border-white/10 bg-panel/70 py-3 pl-12 pr-4 text-sm text-white placeholder:text-stone-500 outline-none transition focus:border-accent focus:ring-2 focus:ring-accent/30"
        />
      </div>

      <div className="flex gap-2" role="group" aria-label="Filter kategori">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => onCategoryChange(item)}
            aria-pressed={category === item}
            className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              category === item
                ? "bg-accent text-white"
                : "border border-white/10 text-stone-300 hover:bg-white/10"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
    </div>
  );
}

