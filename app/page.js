import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Work from "./components/Work";
import Experience from "./components/Experience";
import Services from "./components/Services";
import Github from "./components/Github";
import Stack from "./components/Stack";
import Reviews from "./components/Reviews";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Loader from "./components/Loader";
import CommandMenu from "./components/CommandMenu";

// Rebuild at most every 6 hours so GitHub contributions and reviews stay fresh.
export const revalidate = 21600;

export default function Home() {
  return (
    <div className="kh-root">
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Work />
        <Experience />
        <Services />
        <Github />
        <Stack />
        <Reviews />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <CommandMenu />
    </div>
  );
}
