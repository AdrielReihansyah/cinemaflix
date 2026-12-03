import Link from "next/link";
import { siteConfig } from "@/data/site";

export const metadata = {
  title: "About",
  description: "Mengenal CinemaFlix dan tujuan pembuatannya.",
};

const features = [
  { icon: "🔎", title: "Pencarian Cepat", text: "Cari berdasarkan judul, genre, atau studio dan filter kategori Movie maupun Anime secara instan." },
  { icon: "♡", title: "Daftar Favorit", text: "Simpan judul yang kamu suka. Daftar favorit tersimpan di browser dan tetap ada saat dimuat ulang." },
  { icon: "🎬", title: "Detail Lengkap", text: "Setiap judul punya halaman sendiri berisi sinopsis, rating, genre, dan informasi produksi." },
];

const techStack = ["Next.js 16", "React 19", "App Router", "Tailwind CSS v4", "JavaScript", "ESLint"];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <header className="rounded-2xl border border-white/10 bg-surface/60 p-8 sm:p-14">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Tentang Kami</p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-6xl">
          Cinema<span className="text-accent">Flix</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-stone-300">
          {siteConfig.name} adalah katalog film dan anime bergaya platform streaming modern. Website ini
          dibuat sebagai proyek praktikum untuk mempelajari Next.js 16 dengan App Router, mulai dari
          routing, layout, dynamic route, sampai komponen interaktif.
        </p>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-extrabold text-white">Tujuan Website</h2>
        <p className="mt-3 max-w-3xl leading-relaxed text-stone-400">
          Membantu pengunjung menemukan tontonan berikutnya dengan cepat, sekaligus menjadi contoh nyata
          bagaimana aplikasi Next.js disusun: Server Component untuk halaman, Client Component hanya untuk
          bagian yang butuh interaksi.
        </p>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        {features.map((feature) => (
          <div
            key={feature.title}
            className="rounded-2xl border border-white/10 bg-surface/70 p-6 transition hover:border-accent/50"
          >
            <h3 className="mt-4 text-lg font-bold text-white">{feature.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-400">{feature.text}</p>
          </div>
        ))}
      </section>

      <section className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl border border-white/10 bg-surface/70 p-6">
          <h2 className="text-lg font-bold text-white">Teknologi</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {techStack.map((tech) => (
              <li key={tech} className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold text-stone-200">
                {tech}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-white/10 bg-surface/70 p-6">
          <h2 className="text-lg font-bold text-white">Pembuat</h2>
          <p className="mt-4 text-white">{siteConfig.author}</p>
          <p className="text-sm text-stone-400">NPM {siteConfig.npm}</p>
          <p className="mt-1 text-sm text-stone-400">Tugas Praktikum Pemrograman Web</p>
        </div>
      </section>

      <div className="mt-12 text-center">
        <Link
          href="/catalog"
          className="inline-block rounded-lg bg-accent px-8 py-3 text-sm font-semibold text-white transition hover:bg-accent/85"
        >
          Mulai Jelajahi Katalog
        </Link>
      </div>
    </div>
  );
}

