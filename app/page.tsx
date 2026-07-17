import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Sintoma from "@/components/Sintoma";
import Cadena from "@/components/Cadena";
import Manifiesto from "@/components/Manifiesto";
import Metodo from "@/components/Metodo";
import Autoridad from "@/components/Autoridad";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Sintoma />
        <Cadena />
        <Manifiesto />
        <Metodo />
        <Autoridad />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
