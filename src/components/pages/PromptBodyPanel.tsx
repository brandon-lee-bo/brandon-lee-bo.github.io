'use client';

import { useState } from 'react';
import TextPage from '@/components/pages/TextPage';
import CopyButton from '@/components/ui/CopyButton';
import { TextPageConfig } from '@/types/page';

export default function PromptBodyPanel({
  config,
  content,
  rawContent,
}: {
  config: TextPageConfig;
  content: string;
  rawContent: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="skill-body-panel border border-neutral-200 bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-neutral-200 px-4 py-3">
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="text-sm font-medium text-accent hover:text-accent-dark hover:underline cursor-pointer"
          aria-expanded={expanded}
        >
          {expanded ? 'Collapse Full Prompt' : 'Expand Full Prompt'}
        </button>
        <CopyButton text={rawContent} label="Copy Prompt" size="sm" />
      </div>

      {expanded ? (
        <div className="p-4 sm:p-5">
          <TextPage config={config} content={content} compact />
        </div>
      ) : (
        <div className="px-4 py-4 text-sm text-neutral-600 sm:px-5">
          The full prompt is collapsed by default. Expand it to review or copy the complete template.
        </div>
      )}
    </section>
  );
}
