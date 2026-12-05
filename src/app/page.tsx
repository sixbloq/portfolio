import { About } from "@/components/About";
import { Blog } from "@/components/Blog";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Security } from "@/components/Security";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Projects />
      <Security />
      <Experience />
      <Blog />
      <Contact />
    </>
  );
}
