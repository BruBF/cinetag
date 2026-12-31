import { Link } from 'react-router-dom';
import styles from './Card.module.css';
import { useFavoritosContext } from '../../contextos/FavoritosContext';

function usarCapaLocal(event, id) {
    const img = event.currentTarget;

    if (!img.dataset.local) {
        img.dataset.local = "sim";
        img.src = `/imagens/card_movies/${id}.jpg`;
    }
}

export default function Card({ id, titulo, capa, avaliacao, genero, duracao }) {
    const { favorito, adicionarFavorito } = useFavoritosContext();

    const estaFavoritado = favorito.includes(id);

    return (
        <article className={styles.card}>
            <Link
                to={`/filme/${id}`}
                className={styles.cover}
                aria-label={`Ver ${titulo}`}
            >
                {capa ? (
                    <img
                        src={capa}
                        alt={titulo}
                        onError={(event) => usarCapaLocal(event, id)}
                    />
                ) : (
                    <span>{titulo}</span>
                )}
            </Link>

            <div className={styles.info}>
                <h2>{titulo}</h2>

                <p>
                    <strong>★ {avaliacao}</strong> TMDB · {duracao}
                </p>

                <p>{genero}</p>
            </div>

            <button
                type="button"
                className={styles.favorite}
                onClick={() => adicionarFavorito(id)}
                aria-pressed={estaFavoritado}
                aria-label={
                    estaFavoritado
                        ? `Remover ${titulo} dos favoritos`
                        : `Adicionar ${titulo} aos favoritos`
                }
            >
                <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill={estaFavoritado ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                >
                    <path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z" />
                </svg>
            </button>
        </article>
    );
}
