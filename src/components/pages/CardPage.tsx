import { CardPageConfig } from '@/types/page';

export default function CardPage({
  config,
  embedded = false,
}: {
  config: CardPageConfig;
  embedded?: boolean;
}) {
  return (
    <div>
      <div className={embedded ? 'mb-4' : 'pb-3 mb-6 border-b border-neutral-200'}>
        <h1 className="text-2xl font-semibold tracking-tight text-primary">{config.title}</h1>
        {config.description && (
          <p className="text-sm text-neutral-600 mt-1 max-w-2xl">{config.description}</p>
        )}
      </div>

      <div className="divide-y divide-neutral-200">
        {config.items.map((item, index) => (
          <div key={index} className="py-4 first:pt-0">
            <div className="flex justify-between items-baseline gap-4 mb-1">
              <h3 className="text-base font-semibold text-primary">{item.title}</h3>
              {item.date && <span className="text-xs font-mono text-neutral-500">{item.date}</span>}
            </div>
            {item.subtitle && <p className="text-sm text-neutral-600 mb-2">{item.subtitle}</p>}
            {item.content && (
              <p className="text-sm text-neutral-700 leading-relaxed">{item.content}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
