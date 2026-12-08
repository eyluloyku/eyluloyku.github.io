import { Education, Experience } from "@/components/Background";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Now } from "@/components/Now";
import { PersonJsonLd } from "@/components/PersonJsonLd";
import { Projects } from "@/components/Projects";
import { Publications } from "@/components/Publications";
import { ResearchInterests } from "@/components/ResearchInterests";

export default function Home() {
  return (
    <>
      <Hero />
      <ResearchInterests />
      <Projects />
      <Publications />
      <Education />
      <Experience />
      <Now />
      <Contact />
      <PersonJsonLd />
    </>
  );
}
