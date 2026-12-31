
import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import styles from './Header.module.css';
import HeaderLink from "./HeaderLink";
import { useTheme } from "../../contextos/ThemeContext";

function Header() {
    const [menuAberto, setMenuAberto] = useState(false);
    const location = useLocation();
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        setMenuAberto(false);

        const pagina = location.pathname === "/"
            ? "home"
            : location.pathname.startsWith("/favoritos")
                ? "favorites"
                : "movie";

        document.documentElement.setAttribute("data-page", pagina);
    }, [location.pathname]);

    return (
        <header className={styles.header}>

            <Link to="/" className={styles.logo}>
                <span className={styles.logoCine}>Cine</span>
                <span className={styles.logoTag}>Tag</span>
            </Link>

            <div className={styles.acoes}>

                <nav
                    className={`${styles.menu} ${
                        menuAberto ? styles.aberto : ""
                    }`}
                >
                    <HeaderLink url="/">Home</HeaderLink>
                    <HeaderLink url="/favoritos">Favoritos</HeaderLink>
                </nav>

                <button
                    type="button"
                    role="switch"
                    aria-checked={theme === 'dark'}
                    aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
                    className={styles.toggleTema}
                    onClick={toggleTheme}
                >
                    <span className={styles.toggleTrilho}>
                        <span className={styles.toggleIndicador}>
                            <span className={`material-symbols-outlined ${styles.iconeToggle}`}>
                                {theme === 'light' ? 'sunny' : 'mode_night'}
                            </span>
                        </span>
                    </span>
                </button>

                <button
                    type="button"
                    className={styles.botaoMenu}
                    onClick={() => setMenuAberto(!menuAberto)}
                    aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
                    aria-expanded={menuAberto}
                >
                    <div
                        className={`${styles.animatedIcon} ${
                            menuAberto ? styles.open : ""
                        }`}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </button>

            </div>
        </header>
    );
}

export default Header;
