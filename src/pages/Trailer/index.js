import Banner from 'components/Banner';
import styles from './Trailer.module.css';
import { useFilmesContext } from '../../contextos/MovieContext';
import { useParams } from 'react-router-dom';
import Container from 'components/Container';
import NaoEncontrada from 'pages/NaoEncontrada';

function Trailer() {
    const { movies, carregando } = useFilmesContext();
    const { id } = useParams();

    const filme = movies.find(
        (filme) => filme.id === Number(id)
    );

    if (carregando) {
        return <p>Carregando...</p>;
    }

    if (!filme) {
        return <NaoEncontrada />;
    }

    return (
        <>
            <Banner imagem="player" />

            <Container>
                <section className={styles.container}>
                    <div className={styles.detalhes}>
                        <h2>{filme.titulo}</h2>

                        <p>{filme.enredo}</p>

                        <p>
                            <strong>Avaliação TMDB:</strong>{' '}
                            {filme.avaliacao}
                        </p>

                        <p>
                            <strong>Gênero:</strong>{' '}
                            {filme.genero}
                        </p>

                        <p>
                            <strong>Duração:</strong>{' '}
                            {filme.duracao}
                        </p>

                        <p>
                            <strong>Diretor:</strong>{' '}
                            {filme.diretor}
                        </p>

                        <p>
                            <strong>Elenco:</strong>{' '}
                            {filme.elenco}
                        </p>

                        <p>
                            <strong>Ano:</strong>{' '}
                            {filme.ano}
                        </p>
                    </div>

                    <div className={styles.trailer}>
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
                            <p>Trailer não disponível.</p>
                        )}
                    </div>
                </section>
            </Container>
        </>
    );
}

export default Trailer;