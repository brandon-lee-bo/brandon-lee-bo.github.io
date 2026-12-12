'use client';

import { useState } from 'react';
import TextPage from '@/components/pages/TextPage';
import CopyButton from '@/components/ui/CopyButton';
import { TextPageConfig } from '@/types/page';

export default function SkillBodyPanel({
  config,
  content,
  rawContent,
  skillName,
  skillDescription,
}: {
  config: TextPageConfig;
  content: string;
  rawContent: string;
  skillName?: string;
  skillDescription?: string;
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
          {expanded ? 'Collapse Full Skill.md' : 'Expand Full Skill.md'}
        </button>
        <CopyButton text={rawContent} label="Copy Skill" size="sm" />
      </div>

      {expanded ? (
        <div className="p-4 sm:p-5">
          {(skillName || skillDescription) && (
            <div className="mb-5 border border-neutral-200 bg-neutral-50 p-3 font-mono text-xs leading-relaxed">
              {skillName && (
                <div>
                  <span className="font-semibold text-accent">name:</span>{' '}
                  <span className="text-neutral-800">{skillName}</span>
                </div>
              )}
              {skillDescription && (
                <div>
                  <span className="font-semibold text-accent">description:</span>{' '}
                  <span className="text-neutral-700">{skillDescription}</span>
                </div>
              )}
            </div>
          )}
          <TextPage config={config} content={content} compact />
        </div>
      ) : (
        <div className="px-4 py-4 text-sm text-neutral-600 sm:px-5">
          Full Skill.md is collapsed by default. Expand it to inspect the full instructions.
        </div>
      )}
    </section>
  );
}
