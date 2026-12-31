import styles from './Banner.module.css';

export default function Banner({ imagem, titulo }) {
    return (
        <div
            className={styles.capa}
            style={{ backgroundImage: `url(/imagens/banner-${imagem}.png)` }}
        >
            <h1>{titulo}</h1>
        </div>
    );
}




