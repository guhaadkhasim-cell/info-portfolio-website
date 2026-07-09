import { ThemeProvider } from "@/components/theme-provider";
import LoadingScreen from "@/components/loading-screen";
import ScrollProgress from "@/components/scroll-progress";
import CursorEffect from "@/components/cursor-effect";
import BackToTop from "@/components/back-to-top";
import Header from "@/components/header";
import Footer from "@/components/footer";

import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import Skills from "@/components/sections/skills";
import Services from "@/components/sections/services";
import Projects from "@/components/sections/projects";
import DatabaseSection from "@/components/sections/database";
import Technologies from "@/components/sections/technologies";
import Experience from "@/components/sections/experience";
import Education from "@/components/sections/education";
import Testimonials from "@/components/sections/testimonials";
import Contact from "@/components/sections/contact";

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <LoadingScreen />
      <ScrollProgress />
      <CursorEffect />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Services />
        <Projects />
        <DatabaseSection />
        <Technologies />
        <Experience />
        <Education />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </ThemeProvider>
  );
}
