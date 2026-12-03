import "./globals.css";
import { Bricolage_Grotesque } from "next/font/google";
import Footer from "@/components/Footer";
import { FavoritesProvider } from "@/components/FavoritesProvider";
import Navbar from "@/components/Navbar";

// Font display dengan karakter kuat, bukan Inter/Roboto yang generik.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

// Metadata untuk SEO. `template` otomatis menambahkan " | CinemaFlix" pada judul halaman lain.
export const metadata = {
  title: {
    default: "CinemaFlix — Modern Movie & Anime Catalog",
    template: "%s | CinemaFlix",
  },
  description: "Jelajahi katalog film dan anime pilihan dengan tampilan modern dan interaktif.",
};

// Root Layout: membungkus SEMUA halaman. Navbar & Footer cukup ditulis sekali di sini.
export default function RootLayout({ children }) {
  return (
    <html lang="id" className={display.variable}>
      <body className="flex min-h-screen flex-col font-sans">
        <FavoritesProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </FavoritesProvider>
      </body>
    </html>
  );
}

