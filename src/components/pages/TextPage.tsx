import ReactMarkdown from 'react-markdown';
import { TextPageConfig } from '@/types/page';

interface TextPageProps {
  config: TextPageConfig;
  content: string;
  embedded?: boolean;
  compact?: boolean;
}

export default function TextPage({
  config,
  content,
  embedded = false,
  compact = false,
}: TextPageProps) {
  const isCv = config.source === 'cv.md';

  return (
    <div className={embedded || compact ? '' : 'max-w-3xl mx-auto'}>
      {!isCv && !compact && (
        <h1 className="text-2xl font-semibold tracking-tight text-primary pb-2 mb-4 border-b border-neutral-200">
          {config.title}
        </h1>
      )}
      {config.description && !compact && (
        <p className="text-sm text-neutral-600 mb-6 max-w-2xl">{config.description}</p>
      )}
      <div
        className={`${isCv ? 'cv-content' : ''} ${
          compact ? 'skill-compact-content' : ''
        } text-neutral-700 leading-relaxed`}
      >
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="text-2xl font-semibold text-primary mt-6 mb-3">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="text-lg font-semibold text-primary mt-6 mb-3 border-b border-neutral-200 pb-1.5">
                {children}
              </h2>
            ),
            h3: ({ children }) => (
              <h3 className="text-base font-semibold text-primary mt-4 mb-2">{children}</h3>
            ),
            p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
            ul: ({ children }) => (
              <ul className="list-disc pl-5 mb-3 space-y-1">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal pl-5 mb-3 space-y-1">{children}</ol>
            ),
            li: ({ children }) => <li className="mb-1">{children}</li>,
            a: ({ ...props }) => (
              <a
                {...props}
                target={props.href?.startsWith('/') ? undefined : '_blank'}
                rel={props.href?.startsWith('/') ? undefined : 'noopener noreferrer'}
                className="text-accent hover:text-accent-dark hover:underline"
              />
            ),
            blockquote: ({ children }) => (
              <blockquote className="border-l-2 border-neutral-300 pl-4 italic my-3 text-neutral-600">
                {children}
              </blockquote>
            ),
            strong: ({ children }) => (
              <strong className="font-semibold text-primary">{children}</strong>
            ),
            em: ({ children }) => <em className="italic text-neutral-600">{children}</em>,
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </div>
  );
}
