import Hero from "@/components/Hero";
import MovieRow from "@/components/MovieRow";
import { getFeaturedMovie, getPopularAnime, getTrendingMovies } from "@/data/movies";

// Server Component: data dibaca langsung di server, tanpa useEffect atau fetch di browser.
export default function HomePage() {
  const featuredMovie = getFeaturedMovie();

  return (
    <>
      <Hero movie={featuredMovie} />
      <MovieRow
        title="Trending Movies"
        subtitle="Film yang paling banyak dibicarakan minggu ini."
        movies={getTrendingMovies()}
      />
      <MovieRow
        title="Popular Anime"
        subtitle="Anime favorit para penggemar, dari klasik hingga terbaru."
        movies={getPopularAnime()}
      />
    </>
  );
}

