"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks } from "@/data/site";
import { useFavorites } from "./FavoritesProvider";

// "/" hanya aktif jika path persis "/", sedangkan menu lain tetap aktif
// di halaman turunannya (contoh: /catalog/3 tetap menandai menu Catalog).
function isActiveLink(pathname, href) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const pathname = usePathname();
  const { favoriteIds } = useFavorites();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-base/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5" onClick={() => setIsMenuOpen(false)}>
          <span className="grid size-9 place-items-center rounded-lg bg-accent">
            <svg viewBox="0 0 24 24" className="size-4 fill-white" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="text-lg font-extrabold tracking-tight text-white">
            Cinema<span className="text-accent">Flix</span>
          </span>
        </Link>

        {/* Menu desktop */}
        <ul className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition ${
                    active
                      ? "bg-white/10 text-white"
                      : "text-stone-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  {link.label}
                  {link.href === "/favorites" && favoriteIds.length > 0 && (
                    <span className="ml-2 rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {favoriteIds.length}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Tombol menu mobile */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label="Buka menu"
          aria-expanded={isMenuOpen}
          className="grid size-10 place-items-center rounded-xl border border-white/10 text-stone-200 md:hidden"
        >
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round">
            {isMenuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {/* Menu mobile */}
      {isMenuOpen && (
        <ul className="space-y-1 border-t border-white/10 px-4 py-3 md:hidden">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                    active ? "bg-white/10 text-white" : "text-stone-400"
                  }`}
                >
                  {link.label}
                  {link.href === "/favorites" && favoriteIds.length > 0 && ` (${favoriteIds.length})`}
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </header>
  );
}

