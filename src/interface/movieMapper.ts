import { Movie } from "./Movie";

interface TmdbGenre {
  id: number;
  name: string;
}

interface TmdbCrewMember {
  job: string;
  name: string;
}

interface TmdbCastMember {
  name: string;
}

interface TmdbDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  vote_average: number;
  runtime: number;
  release_date: string;
  genres: TmdbGenre[];
}

interface TmdbCredits {
  cast: TmdbCastMember[];
  crew: TmdbCrewMember[];
}

interface TmdbTrailer {
  key: string;
}

export function mapMovie(
  details: TmdbDetails,
  credits: TmdbCredits,
  trailer: TmdbTrailer | null
): Movie {
  return {
    id: details.id,

    titulo: details.title,

    enredo: details.overview,

    capa: details.poster_path
      ? `https://image.tmdb.org/t/p/w500${details.poster_path}`
      : "",

    imdbRating:
      details.vote_average.toFixed(1),

    genero: details.genres
      .map(genre => genre.name)
      .join(", "),

    duracao: `${details.runtime} min`,

    diretor:
      credits.crew.find(
        person => person.job === "Director"
      )?.name || "",

    elenco: credits.cast
      .slice(0, 3)
      .map(actor => actor.name)
      .join(", "),

    ano:
      details.release_date?.split("-")[0] || "",

    trailer: trailer
      ? `https://www.youtube.com/embed/${trailer.key}`
      : null
  };
}