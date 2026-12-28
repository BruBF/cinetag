import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode
} from "react";
import { Movie } from "../interface/Movie";
import { getMovies } from "../services/tmdbService";

interface FilmesContextType {
  movies: Movie[];
  carregando: boolean;
  recarregarFilmes: () => Promise<void>;
}

const MovieContext =
  createContext<FilmesContextType>(
    {} as FilmesContextType
  );

MovieContext.displayName = "Filmes";

interface FilmesProviderProps {
  children: ReactNode;
}

export default function MovieProvider({
  children
}: FilmesProviderProps) {
  const [movies, setMovies] =
    useState<Movie[]>([]);

  const [carregando, setCarregando] =
    useState(true);

  async function carregarFilmes() {
    try {
      setCarregando(true);

      const filmesApi =
        await getMovies();

      setMovies(filmesApi);
    } catch (error) {
      console.error(
        "Erro ao carregar filmes:",
        error
      );
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarFilmes();
  }, []);

  return (
    <MovieContext.Provider
      value={{
        movies,
        carregando,
        recarregarFilmes:
          carregarFilmes
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export function useFilmesContext() {
  return useContext(
    MovieContext
  );
}