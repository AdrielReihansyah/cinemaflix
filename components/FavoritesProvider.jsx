"use client";

import { createContext, useContext, useEffect, useState } from "react";

// Context membuat daftar favorit bisa dipakai bersama oleh Navbar, kartu film,
// halaman detail, dan halaman Favorites tanpa harus mengoper props berlapis-lapis.
const FavoritesContext = createContext(null);

const STORAGE_KEY = "cinemaflix-favorites";

export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);
  // isReady = true setelah data localStorage terbaca (mencegah "empty state" berkedip).
  const [isReady, setIsReady] = useState(false);

  // localStorage hanya ada di browser, jadi dibaca di useEffect (setelah hydration)
  // agar HTML server dan client tetap sama dan tidak terjadi hydration error.
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (Array.isArray(saved)) setFavoriteIds(saved);
    } catch {
      // Data rusak diabaikan; favorit dimulai dari kosong.
    }
    setIsReady(true);
  }, []);

  function saveFavorites(nextIds) {
    setFavoriteIds(nextIds);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextIds));
  }

  function toggleFavorite(id) {
    const nextIds = favoriteIds.includes(id)
      ? favoriteIds.filter((favoriteId) => favoriteId !== id)
      : [...favoriteIds, id];
    saveFavorites(nextIds);
  }

  function clearFavorites() {
    saveFavorites([]);
  }

  const value = {
    favoriteIds,
    isReady,
    isFavorite: (id) => favoriteIds.includes(id),
    toggleFavorite,
    clearFavorites,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error("useFavorites harus dipakai di dalam FavoritesProvider");
  }
  return context;
}

