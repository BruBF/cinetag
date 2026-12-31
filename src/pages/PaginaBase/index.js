import Container from "components/Container";
import Header from "components/Header";
import FavoritosProvider from "contextos/FavoritosContext";
import FilmesProvider from "contextos/MovieContext";
import { ThemeProvider } from "contextos/ThemeContext";
import { Outlet } from "react-router-dom";
import Footer from "components/Footer";

function PaginaBase() {
    return (
        <ThemeProvider>
            <main className="pagina-base">
                <Header />

                <FilmesProvider>
                    <FavoritosProvider>
                        <Container>
                            <Outlet />
                        </Container>
                    </FavoritosProvider>
                </FilmesProvider>

                <Footer />
            </main>
        </ThemeProvider>
    );
}

export default PaginaBase;