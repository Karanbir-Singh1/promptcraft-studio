import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublishedToolBySlug, getPublishedTools } from "@/data/tools";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { ToolPageTemplate } from "@/components/tools/ToolPageTemplate";

interface HindiToolRouteProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPublishedTools("hi").map((tool) => ({
    slug: tool.slug,
  }));
}

export async function generateMetadata({
  params,
}: HindiToolRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const tool = getPublishedToolBySlug(slug, "hi");
  if (!tool) {
    return { title: "Tool Not Found", robots: { index: false, follow: false } };
  }
  return buildPageMetadata({
    title: tool.seoTitle,
    description: tool.seoDescription,
    canonicalPath: tool.canonicalUrl,
    locale: "hi",
    alternateLocalePath: tool.alternateLocaleUrl,
  });
}

export default async function HindiToolPage({ params }: HindiToolRouteProps) {
  const { slug } = await params;
  const tool = getPublishedToolBySlug(slug, "hi");
  if (!tool) {
    notFound();
  }
  return <ToolPageTemplate tool={tool} />;
}
