import { useParams } from 'react-router-dom';
import Banner from 'components/Banner';
import NaoEncontrada from 'pages/NaoEncontrada';
import { useFilmesContext } from '../../contextos/MovieContext';
import styles from './Trailer.module.css';

function Trailer() {
    const { movies } = useFilmesContext();
    const { id } = useParams();

    const filme = movies.find(
        (filme) => filme.id === Number(id)
    );

    if (!filme) {
        return <NaoEncontrada />;
    }

    return (
        <>
            <Banner
                imagem="player"
                titulo={filme.titulo}
            />

            <section className={styles.details}>
                <div className={styles.video}>
                    {filme.trailer ? (
                        <iframe
                            key={filme.id}
                            src={filme.trailer}
                            title={`Trailer de ${filme.titulo}`}
                            referrerPolicy="origin"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        />
                    ) : (
                        <span>Trailer não disponível.</span>
                    )}
                </div>

                <div className={styles.information}>
                    <ul className={styles.tags}>
                        <li className={styles.rating}>
                            ★ {filme.avaliacao} TMDB
                        </li>
                        {filme.ano && <li>{filme.ano}</li>}
                        <li>{filme.duracao}</li>
                        <li>{filme.genero}</li>
                    </ul>

                    <p className={styles.synopsis}>
                        {filme.enredo}
                    </p>

                    <dl className={styles.credits}>
                        <dt>Diretor</dt>
                        <dd>{filme.diretor || 'Não informado'}</dd>

                        {filme.elenco && (
                            <>
                                <dt>Elenco</dt>
                                <dd>{filme.elenco}</dd>
                            </>
                        )}
                    </dl>
                </div>
            </section>
        </>
    );
}

export default Trailer;