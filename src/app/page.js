
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Categories from "@/components/Categories";
import SelectionProcess from "@/components/SelectionProcess";
import Nomination from "@/components/Nomination";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Categories />
      <SelectionProcess />
      <Nomination />
      <Contact />
      <Footer />
    </main>
  );
}
