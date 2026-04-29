"use client";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import MovieCard from "./components/MovieCard";
import Pagination from "./components/Pagination";
import Footer from "./components/Footer";
import { fetchMovies, getPosterUrl } from "./utils/fetchMovies";
import type { Movie } from "./utils/fetchMovies";

const MOVIES_PER_PAGE = 10;
const MAX_VISIBLE_PAGES = 7;

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeQuery, setActiveQuery] = useState("movie");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [totalResults, setTotalResults] = useState(0);

  useEffect(() => {
    const loadMovies = async () => {
      setLoading(true);
      try {
        const result = await fetchMovies(page, activeQuery);

        setMovies(result.movies.slice(0, MOVIES_PER_PAGE));
        setErrorMessage(result.error);
        setTotalResults(result.totalResults);
      } finally {
        setLoading(false);
      }
    };

    loadMovies();
  }, [activeQuery, page]);

  const handleSearch = (query: string) => {
    setActiveQuery(query.trim() || "movie");
    setPage(1);
  };

  const totalPages = Math.min(
    MAX_VISIBLE_PAGES,
    Math.max(1, Math.ceil(totalResults / MOVIES_PER_PAGE)),
  );

  const featuredMovie = movies[0];

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar onSearch={handleSearch} />
      <main className="mx-auto flex w-full max-w-[1500px] flex-col px-4 pb-10 sm:px-6 lg:px-10">
        <section className="relative -mx-4 mb-8 min-h-[430px] overflow-hidden border-b border-white/10 px-4 py-16 sm:-mx-6 sm:px-6 lg:-mx-10 lg:px-10">
          {featuredMovie && !loading && (
            <img
              src={getPosterUrl(featuredMovie.Poster)}
              alt=""
              className="absolute inset-0 h-full w-full object-cover opacity-30 blur-[1px]"
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,rgba(5,5,5,0.88)_34%,rgba(5,5,5,0.46)_68%,rgba(5,5,5,0.92)_100%),linear-gradient(0deg,#050505_0%,rgba(5,5,5,0.08)_45%,rgba(5,5,5,0.7)_100%)]" />

          <div className="relative flex min-h-[300px] max-w-4xl flex-col justify-end">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] text-[#e50914]">
              MovieWorld Originals
            </p>
            <h1 className="max-w-3xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
              Unlimited movie nights, one search away.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-300 sm:text-lg">
              Search the catalog, scan poster rows, and open a title card for
              story, cast, runtime, ratings, and more.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span className="rounded bg-white px-5 py-2.5 text-sm font-black text-black shadow-xl shadow-black/30">
                Browse Now
              </span>
              <span className="rounded border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur">
                {totalResults.toLocaleString()} titles found
              </span>
            </div>
          </div>
        </section>

        <section className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-zinc-500">
              Showing results for
            </p>
            <h2 className="mt-1 text-2xl font-black text-white sm:text-3xl">
              {activeQuery}
            </h2>
          </div>
          <div className="text-sm font-semibold text-zinc-400">
            Page <span className="text-white">{page}</span> of{" "}
            <span className="text-white">{totalPages}</span>
          </div>
        </section>

        {loading ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {Array.from({ length: MOVIES_PER_PAGE }).map((_, index) => (
              <div
                key={index}
                className="aspect-[2/3] animate-pulse rounded border border-white/10 bg-white/[0.06]"
              />
            ))}
          </div>
        ) : movies.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {movies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="rounded border border-white/10 bg-white/[0.04] p-10 text-center text-zinc-300">
            {errorMessage || "No movies found"} for{" "}
            <span className="font-semibold text-white">{activeQuery}</span>.
          </div>
        )}
        <div className="py-8">
          <Pagination
            currentPage={page}
            setPage={setPage}
            totalPages={totalPages}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Home;
