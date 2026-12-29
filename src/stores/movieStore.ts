
import { Movie } from "../interface/Movie";
import { getMovies, getMovie } from "../services/tmdbService";

let movies: Movie[] = [];

export async function loadMovies(): Promise<Movie[]> {
  movies = await getMovies();

  return movies;
}

export function getStoredMovies(): Movie[] {
  return movies;
}

export async function getMovieById(
  id: number
): Promise<Movie> {
  const storedMovie = movies.find(
    (movie) => movie.id === id
  );

  if (storedMovie) {
    return storedMovie;
  }

  return getMovie(id);
}

export function clearMovies(): void {
  movies = [];
}
