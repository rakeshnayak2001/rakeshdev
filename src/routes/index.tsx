import { createFileRoute } from "@tanstack/react-router";
import { AmbientBackground } from "@/components/portfolio/AmbientBackground";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Flagship } from "@/components/portfolio/Flagship";
import { Projects } from "@/components/portfolio/Projects";
import { Experience } from "@/components/portfolio/Experience";
import { Skills } from "@/components/portfolio/Skills";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { ScrollKitty } from "@/components/portfolio/ScrollKitty";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen text-foreground">
      <AmbientBackground />
      <Navbar />
      <div className="relative z-10">
        <Hero />
        <div className="content-visibility-auto"><About /></div>
        <div className="content-visibility-auto"><Flagship /></div>
        <div className="content-visibility-auto"><Projects /></div>
        <div className="content-visibility-auto"><Experience /></div>
        <div className="content-visibility-auto"><Skills /></div>
        <div className="content-visibility-auto"><Certifications /></div>
        <div className="content-visibility-auto"><Contact /></div>
        <Footer />
      </div>
      <ScrollKitty />
    </main>
  );
}
