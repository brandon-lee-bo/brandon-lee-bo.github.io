'use client';

import { useEffect, useRef } from 'react';

interface VisitorMapProps {
  scriptSrc?: string;
  clustrmapsId?: string;
}

export default function VisitorMap({ scriptSrc, clustrmapsId }: VisitorMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const resolvedSrc = scriptSrc?.trim()
    ? scriptSrc.trim()
    : clustrmapsId?.trim()
      ? `https://clustrmaps.com/map_v2.js?d=${encodeURIComponent(
          clustrmapsId.trim()
        )}&cl=faf9f6&w=200&co=d8d3c8&ct=7a766e&cmo=947162&cmn=536d82`
      : '';

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !resolvedSrc) return;

    container.innerHTML = '';

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;

    if (resolvedSrc.includes('mapmyvisitors.com')) {
      script.id = 'mapmyvisitors';
    } else if (resolvedSrc.includes('globe.js')) {
      script.id = 'clstr_globe';
    } else {
      script.id = 'clustrmaps';
    }

    script.src = resolvedSrc;
    container.appendChild(script);

    return () => {
      container.innerHTML = '';
    };
  }, [resolvedSrc]);

  if (!resolvedSrc) return null;

  return (
    <div className="mt-5 pt-4 border-t border-neutral-200">
      <div
        ref={containerRef}
        className="w-full max-w-[200px] overflow-hidden opacity-90 [&_img]:max-w-full [&_img]:h-auto"
        aria-label="Visitor map"
      />
    </div>
  );
}
