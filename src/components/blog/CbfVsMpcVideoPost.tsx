'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';

interface ChapterItem {
  act: string;
  timeLabel: string;
  seconds: number;
  title: string;
}

const CHAPTERS: ChapterItem[] = [
  {
    act: 'Act 1',
    timeLabel: '00:00',
    seconds: 0.5,
    title: 'Clearance Geometry & Safety Boundary',
  },
  {
    act: 'Act 2',
    timeLabel: '01:18',
    seconds: 78.4,
    title: 'First-Principles CBF Inequality',
  },
  {
    act: 'Act 3',
    timeLabel: '03:13',
    seconds: 193.7,
    title: 'KKT Closed-Form Orthogonal Projection',
  },
  {
    act: 'Act 4',
    timeLabel: '05:26',
    seconds: 326.6,
    title: 'Boundary Deadlock & Off-Manifold Drift',
  },
  {
    act: 'Act 5',
    timeLabel: '06:46',
    seconds: 406.3,
    title: 'Receding-Horizon MPC Safety Filter',
  },
];

interface TakeawayItem {
  step: string;
  title: string;
  formula: string;
  summary: string;
}

const TAKEAWAYS: TakeawayItem[] = [
  {
    step: '01 · Distance Barrier & Velocity Wall',
    title: 'Proportional Braking Cuts Velocity Space Cleanly in Half',
    formula: 'h(p) = ||p − o||₂ − R,   ḣ(p, u) = n̂ᵀu ≥ −α h(p)',
    summary:
      'Requiring ḣ ≥ 0 everywhere would freeze the arm even far from obstacles. Imposing proportional exponential decay ḣ ≥ −αh lets the arm move freely at large clearance while linearly tightening the inward speed limit to zero at h = 0, forming a crisp linear half-space wall in instantaneous velocity space.',
  },
  {
    step: '02 · Lagrange KKT & Orthogonal Projection',
    title: 'Minimum-Intervention CBF-QP Has an Exact Closed Form',
    formula: 'u* = u_des + max(0, −αh − n̂ᵀu_des) n̂',
    summary:
      'Minimizing ½||u − u_des||₂² subject to n̂ᵀu + αh ≥ 0 via KKT stationarity adds a correction strictly along the outward unit normal n̂. Safe commands pass through untouched (λ = 0), while unsafe commands project orthogonally onto the hyperplane boundary in sub-millisecond CPU time.',
  },
  {
    step: '03 · Normal-Only Side Effects at h = 0',
    title: 'Why Myopic Reactive Shields Stall Head-On or Drift Off-Manifold',
    formula: 'u_des = −c n̂  ⇒  u* = 0   (Boundary Equilibrium Deadlock)',
    summary:
      'At the barrier surface (h = 0), stripping the inward normal component leaves only tangential velocity u_⊥. When nominal motion directly opposes n̂, u* collapses to zero and stalls; when pushed obliquely or displaced by a moving obstacle, memoryless 3D deflection strands frozen visuomotor policies in out-of-distribution (OOD) states.',
  },
  {
    step: '04 · Receding-Horizon MPC Trade-Off',
    title: 'Multi-Step Rollouts Respect Inertia & Curve Around Obstacles',
    formula: 'min ||u₀ − u_des||₂² + Σ w_k||u_k − u_nom,k||₂²   s.t.  h(x_k) ≥ 0,  x_N ∈ X_term',
    summary:
      'Model Predictive Safety Filters (MPSF) roll forward N-step dynamics under explicit acceleration bounds and a terminal safe-braking constraint (q̇_N = 0), avoiding late-braking collisions and curving around head-on blocks — trading sub-millisecond single-step QP latency for multi-step trajectory optimization.',
  },
];

export default function CbfVsMpcVideoPost() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [activeAct, setActiveAct] = useState<string>('Act 1');

  const seekToChapter = (chapter: ChapterItem) => {
    setActiveAct(chapter.act);
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = chapter.seconds;
    void el.play().catch(() => {
      // Ignore autoplay promise rejection if user paused manually
    });
  };

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el) return;
    const t = el.currentTime;
    let current = CHAPTERS[0].act;
    for (const ch of CHAPTERS) {
      if (t + 0.3 >= ch.seconds) {
        current = ch.act;
      }
    }
    if (current !== activeAct) {
      setActiveAct(current);
    }
  };

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-5">
        <Link
          href="/blog/"
          className="inline-flex items-center text-sm text-accent hover:text-accent-dark hover:underline"
        >
          &larr; Back to Blog
        </Link>
      </div>

      <header className="pb-5 mb-6 border-b border-neutral-200">
        <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-neutral-500">
          <span className="font-medium text-accent">Video Lecture</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono">2026-12-27</span>
          <span aria-hidden="true">·</span>
          <span>8 min 42 sec · 1080p 30fps (Chinese Narration &amp; Subtitles)</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-primary leading-snug">
          Deriving Robotic Safety Filters from First Principles: CBF-QP vs. MPC
        </h1>
        <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-neutral-600 max-w-3xl">
          A step-by-step geometric derivation of real-time obstacle-avoidance safety filters on
          articulated robotic arms — building from scalar clearance functions to closed-form KKT
          velocity projection, boundary equilibrium deadlocks, and receding-horizon Model Predictive
          Safety Filters.
        </p>
      </header>

      {/* 16:9 HTML5 Video Player */}
      <section aria-label="Explainer video player" className="mb-8">
        <div className="rounded-lg overflow-hidden border border-neutral-200 bg-neutral-900 shadow-sm aspect-video">
          <video
            ref={videoRef}
            controls
            playsInline
            preload="metadata"
            poster="/blog/cbf-vs-mpc-cover.jpg"
            onTimeUpdate={handleTimeUpdate}
            className="w-full h-full object-contain bg-[#0d1117]"
          >
            <source src="/blog/cbf-vs-mpc-3b1b.mp4" type="video/mp4" />
            Your browser does not support HTML5 MP4 video playback.
          </video>
        </div>

        {/* Interactive Chapter Jump Pills */}
        <div className="mt-3.5">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Chapters (Click to Seek)
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {CHAPTERS.map((ch) => {
              const isCurrent = activeAct === ch.act;
              return (
                <button
                  key={ch.act}
                  type="button"
                  onClick={() => seekToChapter(ch)}
                  className={`text-left px-3 py-2 rounded border text-xs transition-colors cursor-pointer ${
                    isCurrent
                      ? 'border-accent bg-neutral-100 text-primary font-medium'
                      : 'border-neutral-200 bg-white/70 text-neutral-600 hover:border-accent hover:text-primary'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span className="font-semibold text-accent">{ch.act}</span>
                    <span className="font-mono text-[11px] text-neutral-500">{ch.timeLabel}</span>
                  </div>
                  <div className="truncate">{ch.title}</div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Concise Key Takeaways */}
      <section aria-label="Key mathematical takeaways">
        <h2 className="section-heading text-lg font-semibold text-primary">
          Core Mathematical Takeaways
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
          {TAKEAWAYS.map((item) => (
            <div
              key={item.step}
              className="rounded-md border border-neutral-200 bg-white/80 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-sage mb-1">
                  {item.step}
                </div>
                <h3 className="text-sm font-semibold text-primary mb-2">{item.title}</h3>
                <div className="mb-2.5 px-2.5 py-1.5 rounded bg-neutral-50 border border-neutral-200 font-mono text-xs text-primary overflow-x-auto">
                  {item.formula}
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-neutral-600">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
