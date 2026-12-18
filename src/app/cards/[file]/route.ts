import { ImageResponse } from "next/og";
import { projects } from "@/projects";
import { renderCard } from "./card";

export const dynamic = "force-static";

export function generateStaticParams() {
  return ["portfolio", ...projects.map(p => p.slug)].map(slug => ({ file: slug + ".png" }));
}

export async function GET(_request: Request, context: { params: Promise<{ file: string }> }) {
  const { file } = await context.params;
  const project = projects.find(p => p.slug + ".png" === file);
  if (!project && file !== "portfolio.png") return new Response(null, { status: 404 });
  return new ImageResponse(renderCard(project), { width: 1200, height: 630 });
}
