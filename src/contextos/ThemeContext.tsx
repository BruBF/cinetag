
import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode
} from 'react';

// Define os temas permitidos
type Theme = 'light' | 'dark';

// Define o formato dos dados disponibilizados pelo contexto
interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

// Cria o contexto
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Define as propriedades do Provider
interface ThemeProviderProps {
    children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
    const [theme, setTheme] = useState<Theme>(() => {
        const savedTheme = localStorage.getItem('theme');

        return savedTheme === 'dark' || savedTheme === 'light'
            ? savedTheme
            : 'light';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    function toggleTheme(): void {
        setTheme((currentTheme) =>
            currentTheme === 'light' ? 'dark' : 'light'
        );
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

// Hook personalizado para consumir o contexto
export function useTheme(): ThemeContextType {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error(
            'useTheme deve ser utilizado dentro de um ThemeProvider'
        );
    }

    return context;
}
