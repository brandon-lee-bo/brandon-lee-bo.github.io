import Image from 'next/image';
import Link from 'next/link';
import { CollectionItem, CollectionPageConfig } from '@/types/page';
import { renderTextWithLinks } from '@/lib/utils';

function groupedItems(items: CollectionItem[]): Array<[string, CollectionItem[]]> {
  const groups = new Map<string, CollectionItem[]>();
  for (const item of items) {
    const category = item.category || 'Other';
    groups.set(category, [...(groups.get(category) || []), item]);
  }
  return Array.from(groups.entries());
}

function itemInitials(title: string): string {
  return (
    title
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((word) => word[0]?.toUpperCase())
      .join('') || 'N'
  );
}

function CollectionVisual({ item }: { item: CollectionItem }) {
  if (item.image) {
    return (
      <Image
        src={item.image}
        alt=""
        width={220}
        height={150}
        className="h-full w-full object-cover"
      />
    );
  }

  return (
    <div className="collection-visual h-full w-full">
      <span>{itemInitials(item.title)}</span>
    </div>
  );
}

function InstallGuide({ value }: { value: string }) {
  const lines = value.trim().split('\n');

  return (
    <div className="mt-10 border border-neutral-200 bg-neutral-50 p-4">
      <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-neutral-700">
        <code>
          {lines.map((line, index) => {
            const isLabel = line.endsWith(':');
            return (
              <span
                key={`${line}-${index}`}
                className={isLabel ? 'font-semibold text-primary' : 'text-neutral-700'}
              >
                {line || ' '}
                {index < lines.length - 1 ? '\n' : ''}
              </span>
            );
          })}
        </code>
      </pre>
    </div>
  );
}

export default function CollectionPage({
  config,
  items,
}: {
  config: CollectionPageConfig;
  items: CollectionItem[];
}) {
  return (
    <div>
      <div className="pb-3 mb-6 border-b border-neutral-200">
        <h1 className="text-2xl font-semibold tracking-tight text-primary">{config.title}</h1>
        {config.description && (
          <p className="text-sm text-neutral-600 mt-1 max-w-2xl">
            {renderTextWithLinks(config.description)}
          </p>
        )}
      </div>

      {items.length === 0 ? (
        <p className="text-sm text-neutral-600">No entries yet.</p>
      ) : (
        <div className="space-y-8">
          {groupedItems(items).map(([category, groupItems]) => (
            <section key={category}>
              <h2 className="mb-3 pb-1.5 border-b border-neutral-200 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                {category}
              </h2>
              <div className="divide-y divide-neutral-200">
                {groupItems.map((item) => {
                  const cardContent = (
                    <>
                      <div className="h-[110px] border border-neutral-200 bg-neutral-50 overflow-hidden">
                        <CollectionVisual item={item} />
                      </div>
                      <div className="min-w-0">
                        <div className="mb-1 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
                          {item.type && <span>{item.type}</span>}
                          {item.type && item.date && <span aria-hidden="true">·</span>}
                          {item.date && <span className="font-mono">{item.date}</span>}
                        </div>
                        <h3 className="mb-1 text-base font-semibold text-primary group-hover:text-accent group-hover:underline">
                          {item.title}
                        </h3>
                        {item.description && (
                          <p className="line-clamp-3 text-sm leading-relaxed text-neutral-600">
                            {item.description}
                          </p>
                        )}
                        {item.tags.length > 0 && (
                          <p className="mt-2 text-xs text-neutral-500">
                            {item.tags.slice(0, 5).join(' · ')}
                          </p>
                        )}
                      </div>
                    </>
                  );

                  if (item.href) {
                    if (item.href.startsWith('/')) {
                      return (
                        <Link
                          key={item.slug}
                          href={item.href}
                          className="group grid py-4 gap-4 md:grid-cols-[160px_1fr] items-start"
                        >
                          {cardContent}
                        </Link>
                      );
                    }
                    return (
                      <a
                        key={item.slug}
                        href={item.href}
                        className="group grid py-4 gap-4 md:grid-cols-[160px_1fr] items-start"
                      >
                        {cardContent}
                      </a>
                    );
                  }

                  return (
                    <Link
                      key={item.slug}
                      href={`${config.basePath}/${item.slug}/`}
                      className="group grid py-4 gap-4 md:grid-cols-[160px_1fr] items-start"
                    >
                      {cardContent}
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {config.install_guide && <InstallGuide value={config.install_guide} />}
    </div>
  );
}
