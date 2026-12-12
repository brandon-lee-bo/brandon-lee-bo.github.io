import { notFound } from 'next/navigation';
import { getPageConfig, getMarkdownContent, getBibtexContent, getCollectionItems } from '@/lib/content';
import { getConfig } from '@/lib/config';
import { parseBibTeX } from '@/lib/bibtexParser';
import PublicationsList from '@/components/publications/PublicationsList';
import TextPage from '@/components/pages/TextPage';
import CardPage from '@/components/pages/CardPage';
import CollectionPage from '@/components/pages/CollectionPage';
import {
  BasePageConfig,
  PublicationPageConfig,
  TextPageConfig,
  CardPageConfig,
  CollectionPageConfig,
} from '@/types/page';
import { Metadata } from 'next';

const KNOWN_SUBPAGES = ['publications', 'cv', 'skills', 'prompts', 'blog'];

export function generateStaticParams() {
  const config = getConfig();
  const navPages = config.navigation
    .filter((nav) => nav.type === 'page' && nav.target !== 'about')
    .map((nav) => nav.target);

  const slugs = Array.from(new Set([...KNOWN_SUBPAGES, ...navPages])).filter(
    (slug) => getPageConfig(slug) !== null
  );

  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageConfig = getPageConfig(slug) as BasePageConfig | null;

  if (!pageConfig) {
    return {};
  }

  return {
    title: pageConfig.title,
    description: pageConfig.description,
  };
}

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pageConfig = getPageConfig(slug) as BasePageConfig | null;

  if (!pageConfig) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {pageConfig.type === 'publication' && (
        <PublicationPage config={pageConfig as PublicationPageConfig} />
      )}
      {pageConfig.type === 'text' && (
        <TextPageWrapper config={pageConfig as TextPageConfig} />
      )}
      {pageConfig.type === 'card' && (
        <CardPage config={pageConfig as CardPageConfig} />
      )}
      {pageConfig.type === 'collection' && (
        <CollectionPage
          config={pageConfig as CollectionPageConfig}
          items={getCollectionItems((pageConfig as CollectionPageConfig).directory)}
        />
      )}
    </div>
  );
}

function PublicationPage({ config }: { config: PublicationPageConfig }) {
  const bibtex = getBibtexContent(config.source);
  const publications = parseBibTeX(bibtex);
  return <PublicationsList config={config} publications={publications} />;
}

function TextPageWrapper({ config }: { config: TextPageConfig }) {
  const content = getMarkdownContent(config.source);
  return <TextPage config={config} content={content} />;
}
