"use client";

import Link from "next/link";
import styles from "./Header.module.css"
import { usePathname } from "next/navigation";
import Image from "next/image";



function Header() {

    const pathname = usePathname();

    return(
        <nav className={styles.nav} >
            <div className={styles.Logo}>
                <Image src="/Logo.png" alt="Logo Portal Turismo" width={40} height={40} />
                <h1>Portal Turismo</h1>
            </div>
            <div>
                <Link 
                    href="/"
                    className={pathname === "/" ? styles.ativo : styles.link }
                >
                    Inicio
                </Link>
                <Link 
                    href="/destinos"
                    className={pathname === "/destinos" ? styles.ativo : styles.link }
                >
                    Destinos
                </Link>
            </div>
        </nav>
    );
}
export default Header;