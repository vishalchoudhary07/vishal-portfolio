interface ProjectItem {
  slug: string;
  name: string;
  number: string;
  category: string;
  title: string;
  titleAccent: string;
  description: string;
  tech: string[];
  accent: string;
  cardAccent: string;
  note: string;
  noteText: string;
  github: string;
  live?: string;
}

export const projects: ProjectItem[] = [
  {
    slug: "context-aware-firewall",
    name: "Context-Aware Firewall",
    number: "01",
    category: "NETWORK SECURITY",
    title: "Context-Aware",
    titleAccent: "Firewall.",
    description:
      "A Java-based packet inspection firewall that captures live network traffic via Pcap4J and evaluates protocol context before allowing or blocking packets.",
    tech: ["Java", "Pcap4J", "Packet Analysis", "Security Rules"],
    accent: "#FF4D2D",
    cardAccent: "#FF5E40",
    note: "PACKETS → CONTEXT → DECISION",
    noteText:
      "Security should evaluate application context, not just static port numbers.",
    github: "https://github.com/vishalchoudhary07/Centralized-Application---Context-Aware-Firewall",
  },
  {
    slug: "post-office-search",
    name: "AI Post Office Search",
    number: "02",
    category: "AI / GEOSPATIAL SEARCH",
    title: "AI-Powered",
    titleAccent: "Post Office Search.",
    description:
      "A hybrid semantic and geospatial retrieval engine built to resolve ambiguous natural-language queries to exact Indian post offices.",
    tech: ["FastAPI", "PostgreSQL", "PostGIS", "Sentence Transformers"],
    accent: "#1D4ED8",
    cardAccent: "#60A5FA",
    note: "SEMANTIC + GEOSPATIAL",
    noteText:
      "Vector embeddings capture intent; PostGIS spatial indexing grounds it in reality.",
    github: "https://github.com/vishalchoudhary07/AI-Powered-Delivery-Post-Office-Identification--DPO-System",
  },
  {
    slug: "sorting-visualizer",
    name: "Sorting Visualizer",
    number: "03",
    category: "ALGORITHM VISUALIZATION",
    title: "Algorithms,",
    titleAccent: "made visible.",
    description:
      "An interactive sorting and algorithm sandbox built with JavaScript and HTML5 Canvas to make time complexity and array mutations tangible.",
    tech: ["JavaScript", "HTML5 Canvas", "Data Structures"],
    accent: "#0F766E",
    cardAccent: "#34D399",
    note: "INTERACTIVE SANDBOX",
    noteText:
      "Click the algorithm pills or press RUN in the panel to test the live visualizer.",
    github: "https://github.com/vishalchoudhary07/sorting-visualizer",
    live: "https://vishalchoudhary07.github.io/sorting-visualizer/",
  },
];
