import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.css"



function Footer() {
    return(
        <div className={styles.conteiner}>
            <div className={styles.Footer}>
                <div className={styles.CardFooter}>
                    <div className={styles.Logo}>
                        <Image src="/Logo.png" alt="Logo Portal Turismo" width={40} height={40} />
                        <h1>Portal Turismo</h1>
                    </div>
                    <p>Seu guia para descobrir os melhores destinos turísticos do Brasil.</p>
                </div>
                <div className={styles.CardFooter}>
                    <h1>Navegação</h1>
                    <div className={styles.link}>
                        <Link href="/" >Início</Link>
                        <Link href="/destinos" >Destinos</Link>
                    </div>
                </div>
                <div className={styles.CardFooter}>
                    <h1>Redes Sociais</h1>
                    <div className="redes">
                        <Image src="/facebook.png" alt="facebook" width={40} height={40}/>
                        <Image src="/instagram.png" alt="instagram" width={40} height={40}/>
                        <Image src="/x.png" alt="x" width={40} height={40} />
                    </div>
                </div>
            </div>
            <div className={styles.Direitos}>© Portal Turismo. Todos os direitos reservados</div>
        </div>
    );
}
export default Footer;