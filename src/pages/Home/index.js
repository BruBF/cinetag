import Banner from "../../components/Banner";
import Card from "components/Card";
import CardContainer from "components/CardContainer";
import { useFilmesContext } from '../../contextos/MovieContext';

function Home() {
    const { movies } = useFilmesContext();

    return (
        <>
            <Banner
                imagem="home"
                titulo="Conheça mais sobre os filmes de Alfred Hitchcock"
            />

            <CardContainer>
                {movies.map((filme) => (
                    <Card
                        {...filme}
                        key={filme.id}
                    />
                ))}
            </CardContainer>
        </>
    );
}

export default Home;