import Hero from "@/componentes/Hero";
import styles from "./page.module.css";
import Sobre from "@/componentes/SeçãoDeInformação";

export default function Home() {
  return (
    <div>
      <Hero/>
      <Sobre/>
    </div>
  );
}
