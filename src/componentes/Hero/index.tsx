import Link from "next/link";
import styles from "./Hero.module.css"


function Hero() {
    return(
        <section className={styles.body}>
            <div className={styles.conteudo}>
                <h1>Explore os melhores destinos do Brasil</h1>
                <h2>Encontre lugares incríveis, conheça culturas únicas e viva experiências inesquecíveis</h2>
                <Link href="/destinos"  >Ver destinos</Link>
            </div>
        </section>
    );
}
export default Hero;