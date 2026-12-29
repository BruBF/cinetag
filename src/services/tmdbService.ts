
import type { Movie } from "../interface/Movie";
import type {
  HitchcockMovie,
  TmdbSearchResult,
  TmdbVideo
} from "../interface/TmdbInterface";
import { mapMovie } from "../interface/movieMapper";

const BASE_URL = import.meta.env.VITE_API_URL ?? "https://cinetag-api-fkga.onrender.com";

const HITCHCOCK_TITLES: HitchcockMovie[] = [
  { title: "Dial M for Murder", year: 1954 },
  { title: "Strangers on a Train", year: 1951 },
  { title: "Rear Window", year: 1954 },
  { title: "North by Northwest", year: 1959 },
  { title: "Psycho", year: 1960 },
  { title: "Rope", year: 1948 },
  { title: "The Birds", year: 1963 },
  { title: "Vertigo", year: 1958 }
];

async function requestTmdb(url: string) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Erro na API TMDB: ${response.status} - ${response.statusText}`
    );
  }

  return response.json();
}

async function searchMovie(
  movie: HitchcockMovie
): Promise<TmdbSearchResult | null> {
  const params = new URLSearchParams({
    query: movie.title,
    language: "pt-BR",
    primary_release_year: String(movie.year)
  });

  const data = await requestTmdb(
    `${BASE_URL}/search/movie?${params}`
  );

  const result = data.results?.find(
    (item: TmdbSearchResult) => {
      const titleMatches =
        item.original_title?.toLowerCase() ===
          movie.title.toLowerCase() ||
        item.title?.toLowerCase() ===
          movie.title.toLowerCase();

      const yearMatches =
        item.release_date?.startsWith(String(movie.year));

      return titleMatches && yearMatches;
    }
  );

  if (!result) {
    console.warn(`Filme não encontrado: ${movie.title}`);
    return null;
  }

  return result;
}

async function getDetails(id: number) {
  return requestTmdb(
    `${BASE_URL}/movie/${id}?language=pt-BR`
  );
}

async function getCredits(id: number) {
  return requestTmdb(
    `${BASE_URL}/movie/${id}/credits?language=pt-BR`
  );
}

async function getTrailer(id: number): Promise<TmdbVideo | null> {
  const params = new URLSearchParams({
    language: "pt-BR",
    include_video_language: "pt-BR,en,null"
  });

  const data = await requestTmdb(
    `${BASE_URL}/movie/${id}/videos?${params}`
  );

  const trailer = data.results?.find(
    (video: TmdbVideo) =>
      video.site === "YouTube" &&
      video.type === "Trailer" &&
      video.key
  );

  return trailer || null;
}

export async function getMovie(id: number): Promise<Movie> {
  const [details, credits, trailer] = await Promise.all([
    getDetails(id),
    getCredits(id),
    getTrailer(id)
  ]);

  return mapMovie(details, credits, trailer);
}

export async function getMovies(): Promise<Movie[]> {
  const movieSearches = await Promise.all(
    HITCHCOCK_TITLES.map(searchMovie)
  );

  const validMovies = movieSearches.filter(
    (movie): movie is TmdbSearchResult => movie !== null
  );

  const movies = await Promise.all(
    validMovies.map(movie => getMovie(movie.id))
  );

  return movies;
}
