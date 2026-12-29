import {
  createContext,
  useContext,
  useState,
  ReactNode
} from "react";

interface FavoritosContextType {
  favorito: number[];

  adicionarFavorito: (
    id: number
  ) => void;
}

const FavoritosContext =
  createContext<FavoritosContextType>(
    {} as FavoritosContextType
  );

FavoritosContext.displayName =
  "Favoritos";

interface FavoritosProviderProps {
  children: ReactNode;
}

export default function FavoritosProvider({
  children
}: FavoritosProviderProps) {
  const [favorito, setFavorito] =
    useState<number[]>([]);

  function adicionarFavorito(
    id: number
  ) {
    const existe =
      favorito.includes(id);

    if (existe) {
      setFavorito(
        favorito.filter(
          favoritoId =>
            favoritoId !== id
        )
      );

      return;
    }

    setFavorito([
      ...favorito,
      id
    ]);
  }

  return (
    <FavoritosContext.Provider
      value={{
        favorito,
        adicionarFavorito
      }}
    >
      {children}
    </FavoritosContext.Provider>
  );
}

export function useFavoritosContext() {
  return useContext(
    FavoritosContext
  );
}