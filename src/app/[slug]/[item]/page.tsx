import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import TextPage from '@/components/pages/TextPage';
import SkillBodyPanel from '@/components/pages/SkillBodyPanel';
import PromptBodyPanel from '@/components/pages/PromptBodyPanel';
import { getCollectionItem, getCollectionItems } from '@/lib/content';
import { TextPageConfig } from '@/types/page';

const COLLECTIONS = {
    skills: {
        directory: 'skill',
        title: 'Skills',
        basePath: '/skills',
    },
    prompts: {
        directory: 'prompt',
        title: 'Prompt',
        basePath: '/prompts',
    },
    blog: {
        directory: 'blog',
        title: 'Blog',
        basePath: '/blog',
    },
} as const;

type CollectionKey = keyof typeof COLLECTIONS;

function collectionConfig(slug: string) {
    return COLLECTIONS[slug as CollectionKey] || null;
}

function removeDuplicateTitle(content: string, title: string): string {
    const escaped = title.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return content.replace(new RegExp(`^#\\s+${escaped}\\s*\\n+`, 'i'), '');
}

function frontmatterValue(content: string, key: string): string {
    const match = content.match(/^---\s*\n([\s\S]*?)\n---\s*\n?/);
    if (!match) return '';

    for (const line of match[1].split('\n')) {
        const separator = line.indexOf(':');
        if (separator === -1) continue;
        if (line.slice(0, separator).trim() !== key) continue;
        return line.slice(separator + 1).trim().replace(/^["']|["']$/g, '');
    }

    return '';
}

function officialSkillContent(content: string, rawContent: string, title: string): string {
    const name = frontmatterValue(rawContent, 'name') || title;
    const description = frontmatterValue(rawContent, 'description');

    return `---\nname: ${name}\ndescription: ${description}\n---\n\n${removeDuplicateTitle(content, title)}`;
}

export function generateStaticParams() {
    return Object.entries(COLLECTIONS).flatMap(([slug, config]) =>
        getCollectionItems(config.directory).map((entry) => ({
            slug,
            item: entry.slug,
        }))
    );
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; item: string }> }): Promise<Metadata> {
    const { slug, item } = await params;
    const config = collectionConfig(slug);
    if (!config) return {};

    const entry = getCollectionItem(config.directory, item);
    if (!entry) return {};

    return {
        title: entry.title,
        description: entry.description,
    };
}

export default async function CollectionItemPage({ params }: { params: Promise<{ slug: string; item: string }> }) {
    const { slug, item } = await params;
    const config = collectionConfig(slug);
    if (!config) notFound();

    const entry = getCollectionItem(config.directory, item);
    if (!entry) notFound();

    const pageConfig: TextPageConfig = {
        type: 'text',
        title: entry.title,
        description: entry.description,
        source: entry.source,
    };

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="mb-6">
                <Link href={`${config.basePath}/`} className="inline-flex text-sm text-accent hover:text-accent-dark hover:underline">
                    Back to {config.title}
                </Link>
            </div>
            {slug === 'skills' || slug === 'prompts' ? (
                <article>
                    <header className="mb-6 pb-3 border-b border-neutral-200">
                        <h1 className="mb-2 text-2xl font-semibold tracking-tight text-primary">{entry.title}</h1>
                        {entry.description && (
                            <p className="text-sm leading-relaxed text-neutral-600">
                                {entry.description}
                            </p>
                        )}
                    </header>
                    {slug === 'skills' ? (
                        <SkillBodyPanel
                            config={pageConfig}
                            content={removeDuplicateTitle(entry.content, entry.title)}
                            rawContent={officialSkillContent(entry.content, entry.rawContent, entry.title)}
                            skillName={frontmatterValue(entry.rawContent, 'name') || entry.title}
                            skillDescription={frontmatterValue(entry.rawContent, 'description')}
                        />
                    ) : (
                        <PromptBodyPanel
                            config={pageConfig}
                            content={removeDuplicateTitle(entry.content, entry.title)}
                            rawContent={removeDuplicateTitle(entry.content, entry.title)}
                        />
                    )}
                </article>
            ) : (
                <TextPage config={pageConfig} content={removeDuplicateTitle(entry.content, entry.title)} />
            )}
        </div>
    );
}
