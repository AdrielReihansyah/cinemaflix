import Link from "next/link";

export const metadata = {
  title: "404 - Halaman Tidak Ditemukan",
};

// Ditampilkan otomatis untuk URL yang tidak ada, dan saat notFound() dipanggil.
export default function NotFound() {
  return (
    <div>
      <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
        <p className="text-8xl font-bold text-accent sm:text-9xl">
          404
        </p>
        <h1 className="mt-4 text-3xl font-bold text-white">Adegan ini tidak ada di film kami</h1>
        <p className="mt-3 text-stone-400">
          Halaman atau judul yang kamu cari tidak ditemukan. Mungkin tautannya salah atau sudah dipindahkan.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-accent/85"
          >
            Kembali ke Home
          </Link>
          <Link
            href="/catalog"
            className="rounded-lg border border-white/15 px-6 py-3 text-sm font-semibold text-stone-200 transition hover:bg-white/5"
          >
            Buka Catalog
          </Link>
        </div>
      </div>
    </div>
  );
}

