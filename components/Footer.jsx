import Link from "next/link";
import { navLinks, siteConfig } from "@/data/site";

// Server Component: tidak butuh interaksi, jadi tidak memakai 'use client'.
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-surface/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <p className="text-lg font-extrabold text-white">
            Cinema<span className="text-accent">Flix</span>
          </p>
          <p className="mt-1 text-sm text-stone-400">{siteConfig.tagline}</p>
          <p className="mt-3 text-xs text-stone-500">
            Tugas Praktikum Pemrograman Web · {siteConfig.author} · NPM {siteConfig.npm}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-400">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition hover:text-white">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

