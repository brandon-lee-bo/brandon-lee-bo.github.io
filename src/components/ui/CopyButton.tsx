'use client';

import { useState } from 'react';

export default function CopyButton({
  text,
  label = 'Copy',
  size = 'default',
}: {
  text: string;
  label?: string;
  size?: 'default' | 'sm';
}) {
  const [copied, setCopied] = useState(false);

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyText}
      className={`${
        size === 'sm' ? 'px-2.5 py-1 text-xs' : 'px-3 py-1.5 text-sm'
      } border border-neutral-300 bg-white font-medium text-neutral-700 hover:border-accent hover:text-accent transition-colors cursor-pointer`}
    >
      {copied ? 'Copied' : label}
    </button>
  );
}
