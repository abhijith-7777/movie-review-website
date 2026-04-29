"use client";

import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { getPosterUrl } from "../utils/fetchMovies";

interface MovieDetailsProps {
  imdbID: string;
  onClose: () => void;
}

type Rating = {
  Source: string;
  Value: string;
};

type MovieDetailsData = {
  Response?: string;
  Error?: string;
  Title: string;
  Year: string;
  Rated: string;
  Runtime: string;
  Genre: string;
  Director: string;
  Actors: string;
  Plot: string;
  Poster: string;
  Ratings?: Rating[];
};

const API_KEY = "9e035522";

const fetchMovieDetails = async (
  imdbID: string,
): Promise<MovieDetailsData | null> => {
  const res = await fetch(
    `https://www.omdbapi.com/?apikey=${API_KEY}&i=${imdbID}&plot=full`,
  );
  const data = await res.json();

  return data.Response === "False" ? null : (data as MovieDetailsData);
};

const DetailSection = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => (
  <div>
    <h3 className="mb-2 text-xs font-black uppercase tracking-[0.18em] text-zinc-500">
      {title}
    </h3>
    {children}
  </div>
);

const MovieDetails = ({ imdbID, onClose }: MovieDetailsProps) => {
  const [details, setDetails] = useState<MovieDetailsData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        const data = await fetchMovieDetails(imdbID);
        setDetails(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setDetails(null);
      } finally {
        setLoading(false);
      }
    };

    loadDetails();
  }, [imdbID]);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
        <div className="rounded border border-white/10 bg-[#141414] px-6 py-4 text-sm font-medium text-zinc-200 shadow-2xl">
          Loading movie details...
        </div>
      </div>
    );
  }

  if (!details) return null;

  const poster = getPosterUrl(details.Poster);
  const ratings = Array.isArray(details.Ratings) ? details.Ratings : [];
  const metaItems = [
    details.Year,
    details.Runtime,
    details.Rated,
    details.Genre,
  ].filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded border border-white/10 bg-[#141414] shadow-2xl shadow-black/80"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#e50914]/30 via-black/10 to-transparent" />
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/70 text-xl text-zinc-300 backdrop-blur transition hover:bg-white/15 hover:text-white"
          aria-label="Close movie details"
        >
          &times;
        </button>
        <div className="relative flex flex-col gap-7 p-5 sm:p-6 md:flex-row md:p-8">
          <div className="w-full md:w-[34%]">
            <img
              src={poster}
              alt={details.Title}
              className="mx-auto aspect-[2/3] max-h-[560px] w-full rounded object-cover shadow-2xl shadow-black/70"
            />
          </div>
          <div className="w-full md:w-[66%]">
            <div className="pr-10">
              <p className="mb-2 text-xs font-black uppercase tracking-[0.24em] text-[#e50914]">
                Now streaming
              </p>
              <h2 className="text-4xl font-black leading-tight text-white sm:text-5xl">
                {details.Title}
              </h2>
            </div>
            <div className="mt-5 flex flex-wrap gap-2 text-sm">
              {metaItems.map((item) => (
                <span
                  key={item}
                  className="rounded border border-white/10 bg-white/[0.07] px-3 py-1 font-bold text-zinc-200"
                >
                  {item}
                </span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="rounded bg-white px-5 py-2.5 text-sm font-black text-black transition hover:bg-zinc-200">
                Play
              </button>
              <button className="rounded border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/15">
                My List
              </button>
            </div>
            <div className="mt-6 space-y-5">
              <DetailSection title="Story">
                <p className="leading-7 text-zinc-300">{details.Plot}</p>
              </DetailSection>

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailSection title="Director">
                  <p className="text-zinc-200">{details.Director}</p>
                </DetailSection>
                <DetailSection title="Cast">
                  <p className="text-zinc-200">{details.Actors}</p>
                </DetailSection>
              </div>

              {ratings.length > 0 && (
                <DetailSection title="Ratings">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {ratings.map((rating) => (
                      <div
                        key={rating.Source}
                        className="rounded border border-white/10 bg-white/[0.05] p-3"
                      >
                        <p className="text-xs text-zinc-500">{rating.Source}</p>
                        <p className="mt-1 font-bold text-white">
                          {rating.Value}
                        </p>
                      </div>
                    ))}
                  </div>
                </DetailSection>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
