import ReactMarkdown from 'react-markdown';

export interface NewsItem {
  date: string;
  content: string;
}

interface NewsProps {
  id?: string;
  items: NewsItem[];
  title?: string;
}

export default function News({ id, items, title = 'News' }: NewsProps) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-xl font-semibold tracking-tight text-primary pb-2 mb-4 border-b border-neutral-200">
        {title}
      </h2>
      <ul className="space-y-2.5">
        {items.map((item, index) => (
          <li
            key={index}
            className="flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-4 text-[15px] text-neutral-700 leading-relaxed"
          >
            <span className="font-mono text-xs text-neutral-500 sm:w-16 flex-shrink-0">
              {item.date}
            </span>
            <div className="min-w-0">
              <ReactMarkdown
                components={{
                  p: ({ children }) => <span>{children}</span>,
                  strong: ({ children }) => (
                    <strong className="font-semibold text-primary">{children}</strong>
                  ),
                  em: ({ children }) => <em className="italic">{children}</em>,
                  a: ({ ...props }) => (
                    <a
                      {...props}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-accent hover:text-accent-dark hover:underline"
                    />
                  ),
                }}
              >
                {item.content}
              </ReactMarkdown>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
