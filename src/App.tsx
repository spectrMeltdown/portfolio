import { Navbar } from "@/components/layout/navbar";
import { Layout } from "@/app/Layout";
import { About } from "@/app/About";
import { Contact } from "@/app/Contact";
import { Experience } from "@/app/Experience";
import { Footer } from "@/app/Footer";
import { Hero } from "@/app/Hero";
import { Projects } from "@/app/Projects";

function App() {
  return (
    <Layout>
      <a
        href="#main"
        className="sr-only rounded-lg border border-border bg-background px-4 py-2 focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:ring-2 focus:ring-ring"
      >
        Skip to content
      </a>

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <Footer />
    </Layout>
  );
}

export default App;
