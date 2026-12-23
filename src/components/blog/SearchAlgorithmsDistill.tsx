'use client';

import { memo, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import {
  DISTILL_BODY_HTML,
  DISTILL_INIT_JS,
  DISTILL_SCOPED_CSS,
} from './searchAlgorithmsDistillContent';

const DistillCanvas = memo(function DistillCanvas({
  rootRef,
}: {
  rootRef: React.RefObject<HTMLDivElement | null>;
}) {
  return (
    <div
      ref={rootRef}
      className="distill-essay"
      dangerouslySetInnerHTML={{ __html: DISTILL_BODY_HTML }}
    />
  );
});

export default function SearchAlgorithmsDistill() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const router = useRouter();

  useEffect(() => {
    const rootEl = rootRef.current;
    if (!rootEl) return;

    const backLink = rootEl.querySelector('.d-back-link');
    const onBackClick = (e: Event) => {
      e.preventDefault();
      router.push('/blog/');
    };
    if (backLink) {
      backLink.addEventListener('click', onBackClick);
    }

    const runner = new Function('rootEl', DISTILL_INIT_JS) as (
      el: HTMLElement
    ) => () => void;
    const cleanup = runner(rootEl);

    return () => {
      if (backLink) {
        backLink.removeEventListener('click', onBackClick);
      }
      if (typeof cleanup === 'function') {
        cleanup();
      }
    };
  }, [router]);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: DISTILL_SCOPED_CSS }} />
      <DistillCanvas rootRef={rootRef} />
    </>
  );
}
