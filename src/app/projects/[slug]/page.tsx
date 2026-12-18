import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/projects";
import { shareMetadata } from "@/share";

const studies: Record<string, string[]> = {
  "context-aware-firewall": [
    "Two applications can use the same port for very different reasons. A rule based only on that port gives an operator little control over which application can reach a destination.",
    "I built a Java prototype around Pcap4J. The policy layer evaluates traffic against rules for application, domain, protocol and port. Keeping the rules in policies.txt lets an operator change a policy while the monitor keeps running.",
    "The Swing dashboard shows live flows and counts allowed and denied decisions. Repeated denials can trigger an alert, giving the operator a reason to inspect the matching rule.",
    "A policy decision in the dashboard is only part of the picture. The prototype needs independent tests of operating-system enforcement before it can be relied on to block traffic.",
  ],
  "post-office-search": [
    "A location name can match several delivery offices. Searching only by text can surface a plausible result far from the user, while distance alone can miss the place the user actually named.",
    "I combined two signals in a FastAPI service. Sentence Transformers represents the query and office records as vectors. Precomputed office embeddings avoid encoding the full directory on every request. PostGIS provides spatial indexing and distance queries.",
    "The interface places matches on a map so users can check the surrounding area. Someone who knows the district can also browse by state and district without guessing the exact office spelling.",
    "The best balance between name similarity and distance depends on the query. I would evaluate repeated place names separately from misspellings and compare the first few results against known delivery offices.",
  ],
  "sorting-visualizer": [
    "A finished array looks the same whether bubble sort or merge sort produced it. The useful information for a learner is what happened between the first and last frames.",
    "I used JavaScript generators to divide each algorithm into steps. A generator can pause at a comparison or update and retain its place. The playback controls decide when to request another step, independently of the drawing speed.",
    "The visualizer supports eight algorithms and five display styles. Pause a run, step through the next changes, and watch the comparison and swap counters alongside the array.",
    "Animated elapsed time includes the chosen playback delay and drawing work. For comparing algorithms, operation counts on the same input are more informative than the duration of the animation.",
  ],
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project || !studies[slug]) notFound();
  return project;
}

export async function generateMetadata(props: Props) {
  const p = await getStudy(props);
  return shareMetadata(p.name + " — Vishal Choudhary", p.description, p.slug);
}

export default async function CaseStudy(props: Props) {
  const p = await getStudy(props);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];
  return (
    <main className="bg-tech-grid min-h-screen px-6 py-10 text-[#111318] sm:px-12">
      <article className="mx-auto max-w-5xl">
        <nav className="flex justify-between border-b border-black/20 pb-5 font-mono text-xs uppercase tracking-widest">
          <Link href="/#work" className="hover:underline">← All projects</Link>
          <span>Case study / {p.number}</span>
        </nav>
        <header className="py-14 sm:py-24">
          <p className="font-mono text-sm tracking-widest">{p.category}</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tighter sm:text-8xl">{p.name}</h1>
          <div className="my-8 h-2 w-24" style={{ background: p.accent }} />
          <p className="max-w-2xl text-xl leading-relaxed">{p.description}</p>
          <p className="mt-6 font-mono text-sm">{p.tech.join(" / ")}</p>
          <div className="mt-8 flex gap-6 font-semibold text-[#1D4ED8] underline underline-offset-4">
            <a href={p.github}>Source code ↗</a>
            {p.live && <a href={p.live}>Live demo ↗</a>}
          </div>
        </header>
        {["Problem", "Design", "In practice", "Limitations"].map((label, i) => (
          <section key={label} className="grid gap-5 border-t border-black/20 py-9 md:grid-cols-3">
            <h2 className="text-2xl font-bold tracking-tight">{label}</h2>
            <p className="text-lg leading-8 md:col-span-2">{studies[p.slug][i]}</p>
          </section>
        ))}
        <Link href={"/projects/" + next.slug} className="mt-8 block rounded-2xl bg-[#111318] p-8 text-2xl font-semibold text-white hover:bg-[#1D4ED8]">
          <span className="mb-3 block font-mono text-xs uppercase tracking-widest">Next case study</span>
          {next.name} →
        </Link>
      </article>
    </main>
  );
}
