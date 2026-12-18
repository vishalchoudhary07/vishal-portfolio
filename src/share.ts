import type { Metadata } from "next";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site = host ? `https://${host}` : "https://vishalchoudhary07.github.io/vishal-portfolio";

export function shareMetadata(title: string, description: string, slug?: string): Metadata {
  const url = site + (slug ? "/projects/" + slug : "/");
  const image = {
    url: site + "/cards/" + (slug ?? "portfolio") + ".png",
    width: 1200, height: 630, alt: title,
  };
  return {
    title, description,
    openGraph: {
      title, description, url, type: slug ? "article" : "website",
      siteName: "Vishal Choudhary", images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
