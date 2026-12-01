import { notFound } from 'next/navigation';
import { getPageMetadata } from '@/lib/page-metadata';
import { SolutionPage } from '@/components/solutions/SolutionPage';
import { getSolutionPage, solutionPages } from '@/content/solution-pages';
import { getSolutionJsonLd, jsonLdString } from '@/lib/seo';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return solutionPages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  return getPageMetadata(`/solutions/${slug}`);
}

export default async function SolutionRoute({ params }: Params) {
  const { slug } = await params;
  const content = getSolutionPage(slug);
  if (!content) notFound();
  const jsonLd = getSolutionJsonLd(`/solutions/${slug}`, content.navLabel, content.faqs);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <SolutionPage content={content} />
    </>
  );
}
