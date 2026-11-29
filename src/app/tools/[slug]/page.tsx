import { notFound } from "next/navigation";
import { CATEGORY_MAP } from "@/config/categories.config";
import {
  TOOLS_REGISTRY,
  getToolBySlug,
  toToolMetadata,
} from "@/config/tools.config";
import { buildPageMetadata, buildToolJsonLd } from "@/lib/seo";
import { ToolLayout } from "@/components/tools/ToolLayout";
import { ToolRenderer } from "@/components/tools/ToolRenderer";

interface ToolPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return TOOLS_REGISTRY.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    return buildPageMetadata({
      title: "Tool Not Found",
      description: "Explore free online calculators and converters on ClayTools.",
      path: `/tools/${slug}`,
    });
  }

  return buildPageMetadata({
    title: `${tool.name} — Free Online Tool`,
    description: tool.description,
    path: `/tools/${tool.slug}`,
    keywords: tool.keywords,
  });
}

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;
  const tool = getToolBySlug(slug);

  if (!tool) {
    notFound();
  }

  const category = CATEGORY_MAP[tool.category];
  const jsonLdSchemas = buildToolJsonLd({
    name: tool.name,
    description: tool.description,
    path: `/tools/${tool.slug}`,
    categoryName: category.name,
    faqs: tool.faqs,
  });

  return (
    <>
      {jsonLdSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <ToolLayout tool={toToolMetadata(tool)}>
        <ToolRenderer slug={tool.slug} />
      </ToolLayout>
    </>
  );
}
