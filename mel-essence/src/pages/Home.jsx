import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Sobre from "../components/Sobre";
import Produtos from "../components/Produtos";
import Depoimentos from "../components/Depoimentos";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Sobre />
        <Produtos />
        <Depoimentos />
        <Footer />
      </main>
    </>
  );
}
