import Image from "next/image";
import styles from "./Cards.module.css"

function LocaisCards() {

    return(
        <div className={styles.body}>
            <div className={styles.Cards}>
                <Image src="/rio.jpg" alt="Rio" width={600} height={400} />
                <h1>Rio de Janeiro</h1>
                <p>Prais famosas, Cristo Redentor, Pão de Açúcar e muito mais.</p>
            </div>
            <div className={styles.Cards}>
                <Image src="/foz.webp" alt="Foz" width={600} height={400} />
                <h1>Foz do Iguaçu</h1>
                <p>Encante-se com as famosas Cataratas do Iguaçu.</p>
            </div>
            <div className={styles.Cards}>
                <Image src="/gramado.jpg" alt="Gramado" width={600} height={400}/>
                <h1>Gramado</h1>
                <p>Clima ameno, gastronomia e atrações para toda a família.</p>
            </div>
            <div className={styles.Cards}>
                <Image src="/salvador.jpg" alt="Salvador" width={600} height={400} />
                <h1>Salvador</h1>
                <p>História, cultura e praias paradisíacas em um só lugar.</p>
            </div>
        </div>
    );
}
export default LocaisCards;