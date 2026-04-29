"use client";

import { useState } from "react";
import type { KeyboardEvent } from "react";
import { getPosterUrl } from "../utils/fetchMovies";
import type { Movie } from "../utils/fetchMovies";
import MovieDetails from "./MovieDetails";

type MovieCardProps = {
  movie: Movie;
};

const MovieCard = ({ movie }: MovieCardProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const poster = getPosterUrl(movie.Poster);

  const openDetails = () => setShowDetails(true);
  const closeDetails = () => setShowDetails(false);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Enter" && event.key !== " ") return;

    event.preventDefault();
    openDetails();
  };

  return (
    <>
      <div
        className="group relative aspect-[2/3] cursor-pointer overflow-hidden rounded border border-transparent bg-zinc-950 shadow-xl shadow-black/40 outline-none transition duration-300 hover:z-10 hover:scale-[1.055] hover:border-white/20 hover:shadow-2xl hover:shadow-black/70 focus-visible:ring-2 focus-visible:ring-[#e50914]"
        onClick={openDetails}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
        aria-label={`View details for ${movie.Title}`}
      >
        <img
          src={poster}
          alt={movie.Title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent opacity-0 transition duration-300 group-hover:opacity-95" />
        <div className="absolute left-3 right-3 top-3 flex justify-between opacity-0 transition duration-300 group-hover:opacity-100">
          <span className="rounded bg-[#e50914] px-2 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-white">
            Top Pick
          </span>
          <span className="rounded border border-white/15 bg-black/65 px-2.5 py-1 text-xs font-semibold text-zinc-100 backdrop-blur">
            {movie.Year}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <h2 className="line-clamp-2 text-base font-black leading-tight text-white sm:text-lg">
            {movie.Title}
          </h2>
          <div className="mt-3 flex items-center gap-2 text-xs font-bold text-zinc-300">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-black">
              i
            </span>
            More info
          </div>
        </div>
      </div>

      {showDetails && (
        <MovieDetails imdbID={movie.imdbID} onClose={closeDetails} />
      )}
    </>
  );
};

export default MovieCard;
