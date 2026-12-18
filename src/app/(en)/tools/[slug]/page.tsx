import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedToolBySlug, getPublishedTools } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ToolPageTemplate } from "@/components/tools/ToolPageTemplate";

interface ToolRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedTools("en").map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({
  params,
}: ToolRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getPublishedToolBySlug(slug, "en");
  if (!tool) {
    return { title: "Tool Not Found", robots: { index: false, follow: false } };
  }
  return buildPageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    canonicalPath: tool.canonicalUrl,
    locale: "en",
    alternateLocalePath: tool.alternateLocaleUrl,
  });
}

export default async function EnglishToolPage({ params }: ToolRouteProps) {
  const { slug } = await params;
  const tool = getPublishedToolBySlug(slug, "en");
  if (!tool) {
    notFound();
  }
  return <ToolPageTemplate tool={tool} />;
}
