import { existsSync } from "node:fs";
import { join } from "node:path";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";

export default function Home() {
  const base = process.env.NODE_ENV === "production" && !process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "/vishal-portfolio"
    : "";
  const hasResume = existsSync(join(process.cwd(), "public", "Vishal_Resume.pdf"));
  return (
    <main className="min-h-screen bg-[#0a0a0a]">
      <Hero resumeUrl={hasResume ? base + "/Vishal_Resume.pdf" : undefined} />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </main>
  );
}