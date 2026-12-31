import { Link } from 'react-router-dom';
import Banner from 'components/Banner';
import Card from 'components/Card';
import CardContainer from 'components/CardContainer';
import { useFavoritosContext } from '../../contextos/FavoritosContext';
import { useFilmesContext } from '../../contextos/MovieContext';
import styles from './Favoritos.module.css';

export default function Favoritos() {
    const { favorito } = useFavoritosContext();
    const { movies } = useFilmesContext();

    const filmesFavoritos = movies.filter(
        (filme) => favorito.includes(filme.id)
    );

    return (
        <>
            <Banner
                imagem="favoritos"
                titulo="Meus Favoritos"
            />

            {filmesFavoritos.length === 0 ? (
                <div className={styles.empty}>
                    <h2>Nenhum filme favoritado no momento</h2>
                    <p>
                        Volte para a Home e clique no coração para adicionar
                        aos Favoritos.
                    </p>
                    <Link to="/" className={styles.button}>
                        Ver filmes
                    </Link>
                </div>
            ) : (
                <CardContainer>
                    {filmesFavoritos.map((filme) => (
                        <Card
                            {...filme}
                            key={filme.id}
                        />
                    ))}
                </CardContainer>
            )}
        </>
    );
}