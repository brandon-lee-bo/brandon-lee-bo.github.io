import { getConfig } from '@/lib/config';
import { getMarkdownContent, getBibtexContent, getTomlContent, getPageConfig } from '@/lib/content';
import { parseBibTeX } from '@/lib/bibtexParser';
import Profile from '@/components/home/Profile';
import About from '@/components/home/About';
import SelectedPublications from '@/components/home/SelectedPublications';
import News, { NewsItem } from '@/components/home/News';
import { Publication } from '@/types/publication';

interface SectionConfig {
  id: string;
  type: 'markdown' | 'publications' | 'list';
  title?: string;
  source?: string;
  filter?: string;
  limit?: number;
  content?: string;
  publications?: Publication[];
  items?: NewsItem[];
}

export default function Home() {
  const config = getConfig();
  const aboutConfig = getPageConfig<{
    profile?: { research_interests?: string[] };
    sections?: SectionConfig[];
  }>('about');

  const researchInterests = aboutConfig?.profile?.research_interests;

  const sections: SectionConfig[] = (aboutConfig?.sections || []).map((section) => {
    switch (section.type) {
      case 'markdown':
        return {
          ...section,
          content: section.source ? getMarkdownContent(section.source) : '',
        };
      case 'publications': {
        const bibtex = getBibtexContent('publications.bib');
        const allPubs = parseBibTeX(bibtex);
        const filteredPubs =
          section.filter === 'selected' ? allPubs.filter((p) => p.selected) : allPubs;
        return {
          ...section,
          publications: filteredPubs.slice(0, section.limit || 10),
        };
      }
      case 'list': {
        const newsData = section.source
          ? getTomlContent<{ news: NewsItem[] }>(section.source)
          : null;
        return {
          ...section,
          items: newsData?.news || [],
        };
      }
      default:
        return section;
    }
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)] gap-10 lg:gap-14">
        <div>
          <Profile
            author={config.author}
            social={config.social}
            features={config.features}
            researchInterests={researchInterests}
          />
        </div>

        <div className="min-w-0 space-y-10">
          {sections.map((section) => {
            switch (section.type) {
              case 'markdown':
                return (
                  <About
                    key={section.id}
                    id={section.id}
                    content={section.content || ''}
                    title={section.title}
                  />
                );
              case 'publications':
                return (
                  <SelectedPublications
                    key={section.id}
                    id={section.id}
                    publications={section.publications || []}
                    title={section.title}
                  />
                );
              case 'list':
                return (
                  <News
                    key={section.id}
                    id={section.id}
                    items={section.items || []}
                    title={section.title}
                  />
                );
              default:
                return null;
            }
          })}
        </div>
      </div>
    </div>
  );
}
