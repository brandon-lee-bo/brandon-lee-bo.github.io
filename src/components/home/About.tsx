import ReactMarkdown from 'react-markdown';

interface AboutProps {
  id?: string;
  content: string;
  title?: string;
}

export default function About({ id, content, title = 'About' }: AboutProps) {
  return (
    <section id={id} className="scroll-mt-20">
      <h2 className="text-xl font-semibold tracking-tight text-primary pb-2 mb-4 border-b border-neutral-200">
        {title}
      </h2>
      <div className="text-[15px] text-neutral-700 leading-relaxed">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h3 className="text-lg font-semibold text-primary mt-5 mb-2">{children}</h3>
            ),
            h2: ({ children }) => (
              <h3 className="text-base font-semibold text-primary mt-5 mb-2">{children}</h3>
            ),
            h3: ({ children }) => (
              <h3 className="text-[15.5px] font-semibold text-primary mt-5 first:mt-0 mb-1">
                {children}
              </h3>
            ),
            p: ({ children }) => <p className="mb-3 last:mb-0">{children}</p>,
            ul: ({ children }) => (
              <ul className="list-disc pl-5 mb-3 last:mb-0 space-y-1.5">{children}</ul>
            ),
            ol: ({ children }) => (
              <ol className="list-decimal pl-5 mb-3 last:mb-0 space-y-1.5">{children}</ol>
            ),
            li: ({ children }) => <li className="leading-relaxed">{children}</li>,
            a: ({ ...props }) => (
              <a
                {...props}
                target="_blank"
                rel="noopener noreferrer"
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
            em: ({ children }) => (
              <em className="italic text-neutral-600">{children}</em>
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </div>
    </section>
  );
}
