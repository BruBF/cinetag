export interface HitchcockMovie {
  title: string;
  year: number;
}

export interface TmdbSearchResult {
  id: number;
  title: string;
  original_title: string;
  release_date: string;
}

export interface TmdbVideo {
  key: string;
  site: string;
  type: string;
}

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbCrewMember {
  job: string;
  name: string;
}

export interface TmdbCastMember {
  name: string;
}

export interface TmdbDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  vote_average: number;
  runtime: number | null;
  release_date: string;
  genres: TmdbGenre[];
}

export interface TmdbCredits {
  cast: TmdbCastMember[];
  crew: TmdbCrewMember[];
}