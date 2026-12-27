import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Stack from "./components/Stack";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {Array.from({ length: 4 }).map((_, index) => (
              <span key={index}>SOFTWARE DEVELOPMENT <b>✦</b> DEVOPS <b>✦</b> AUTOMATION <b>✦</b> INFRASTRUCTURE <b>✦</b>&nbsp;</span>
            ))}
          </div>
        </div>
        <About />
        <Stack />
      </main>
      <Footer />
    </>
  );
}