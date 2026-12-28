import { Movie } from "../interface/Movie";
import { mapMovie } from "../interface/movieMapper";

const TOKEN = process.env.REACT_APP_TMDB_TOKEN;

const BASE_URL = "https://api.themoviedb.org/3";

const headers: HeadersInit = {
  Authorization: `Bearer ${TOKEN}`,
  "Content-Type": "application/json"
};

const HITCHCOCK_TITLES = [
  "Dial M for Murder",
  "Strangers on a Train",
  "Rear Window",
  "North by Northwest",
  "Psycho",
  "Rope",
  "The Birds",
  "Vertigo"
];

async function searchMovie(title: string) {
  const response = await fetch(
    `${BASE_URL}/search/movie?query=${encodeURIComponent(
      title
    )}&language=pt-BR`,
    {
      headers
    }
  );

  const data = await response.json();

  return data.results?.[0] || null;
}

async function getDetails(id: number) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?language=pt-BR`,
    {
      headers
    }
  );

  return response.json();
}

async function getCredits(id: number) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/credits?language=pt-BR`,
    {
      headers
    }
  );

  return response.json();
}

async function getTrailer(id: number) {
  const response = await fetch(
    `${BASE_URL}/movie/${id}/videos?language=pt-BR`,
    {
      headers
    }
  );

  const data = await response.json();

  return (
    data.results.find(
      (video: any) =>
        video.site === "YouTube" &&
        video.type === "Trailer"
    ) || null
  );
}

export async function getMovie(
  id: number
): Promise<Movie> {
  const [
    details,
    credits,
    trailer
  ] = await Promise.all([
    getDetails(id),
    getCredits(id),
    getTrailer(id)
  ]);

  return mapMovie(
    details,
    credits,
    trailer
  );
}

export async function getMovies(): Promise<Movie[]> {
  const movieSearches =
    await Promise.all(
      HITCHCOCK_TITLES.map(
        searchMovie
      )
    );

  const validMovies =
    movieSearches.filter(Boolean);

  const movies =
    await Promise.all(
      validMovies.map(movie =>
        getMovie(movie.id)
      )
    );

  return movies;
}