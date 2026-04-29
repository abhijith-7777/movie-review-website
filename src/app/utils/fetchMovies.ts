export type Movie = {
  Title: string;
  Year: string;
  Poster: string;
  imdbID: string;
};

export type MovieSearchResult = {
  movies: Movie[];
  error: string | null;
  totalResults: number;
};

const API_KEY = "9e035522";
const DEFAULT_SEARCH_QUERY = "movie";

export const POSTER_FALLBACK =
  "https://placehold.co/600x900/18181b/f4f4f5?text=No+Poster";

export const getPosterUrl = (poster: string) =>
  poster && poster !== "N/A" ? poster : POSTER_FALLBACK;

export async function fetchMovies(
  page: number,
  searchQuery = DEFAULT_SEARCH_QUERY,
): Promise<MovieSearchResult> {
  const query = searchQuery.trim() || DEFAULT_SEARCH_QUERY;

  try {
    const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(
        query,
      )}&page=${page}`,
    );
    const data = await res.json();

    if (data.Response === "True" && Array.isArray(data.Search)) {
      return {
        movies: data.Search,
        error: null,
        totalResults: Number(data.totalResults) || data.Search.length,
      };
    }

    return {
      movies: [],
      error: data.Error || "No results found",
      totalResults: 0,
    };
  } catch (error) {
    console.error("Fetch error:", error);
    return {
      movies: [],
      error: "Unable to search movies right now",
      totalResults: 0,
    };
  }
}
