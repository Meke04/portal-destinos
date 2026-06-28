import Image from "next/image";
import Link from "next/link";
import styles from "./Sobre.module.css"
function Sobre() {
    return (
        <div className={styles.body}>
            <div className={styles.CardDisplay}>
                <div className={styles.Card}>
                    <Image src="/descubra.png" alt="descubra" width={100} height={100}/>
                    <h1>Descubra</h1>
                    <p>Destinos paradidíaco e cidades encantadoras.</p>
                </div>
                <div className={styles.Card}>
                    <Image src="/experiencias.png" alt="experiencias" width={100} height={100}/>
                    <h1>Experiências</h1>
                    <p>Viva momentos únicos e memoráveis.</p>
                </div>
                <div className={styles.Card}>
                    <Image src="/planeje.png" alt="planeje" width={100} height={100}/>
                    <h1>Planeje</h1>
                    <p>Dicas e informaçõespara sua Próxima viagem.</p>
                </div>
            </div>
            <div className={styles.frase}>
                <Image src="/mala.png" alt="mala" width={80} height={80}/>
                <div>
                    <h2>Pronto para sua próxima aventura?</h2>
                    <p>Navegue pelo destinose escolha o próximo lugar para visitar.</p>
                </div>
                <div className={styles.link}>
                    <Link href="/destinos">Ver destinos</Link>
                </div>
            </div>
        </div>
    );
}
export default Sobre;
