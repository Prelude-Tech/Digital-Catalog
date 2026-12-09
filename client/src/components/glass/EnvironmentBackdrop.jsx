import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const ENVIRONMENTS = {
  archive: {
    src: '/assets/environments/env-archive.webp',
    label: 'The Archive',
    tint: 'rgba(8, 11, 18, 0.52)',
  },
  structure: {
    src: '/assets/environments/env-structure.webp',
    label: 'The Structure',
    tint: 'rgba(5, 7, 12, 0.56)',
  },
  flow: {
    src: '/assets/environments/env-flow.webp',
    label: 'The Flow',
    tint: 'rgba(8, 11, 18, 0.48)',
  },
  playground: {
    src: '/assets/environments/env-playground.webp',
    label: 'The Playground',
    tint: 'rgba(11, 18, 32, 0.36)',
  },
};

export function resolveEnvironmentKey(pathname = '/') {
  const p = pathname.toLowerCase();
  if (p.startsWith('/men')) return 'structure';
  if (p.startsWith('/women')) return 'flow';
  if (p.startsWith('/kids')) return 'playground';
  return 'archive';
}

export default function EnvironmentBackdrop() {
  const { pathname } = useLocation();
  const [scrollOffset, setScrollOffset] = useState(0);
  const envKey = resolveEnvironmentKey(pathname);
  const env = ENVIRONMENTS[envKey];

  useEffect(() => {
    const onScroll = () => {
      const y = Math.min(window.scrollY || 0, 1200);
      setScrollOffset(Math.round(y * 0.015 * 10) / 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#05070C]"
    >
      <img
        key={env.src}
        src={env.src}
        alt=""
        style={{ transform: `translate3d(0, -${scrollOffset}px, 0)` }}
        className="w-full h-full object-cover object-center transition-opacity duration-500 will-change-transform"
      />
      {/* Directional left-to-right scrim preserving dark negative space for typography */}
      <div
        style={{
          background: `linear-gradient(90deg, rgba(5,7,12,0.88) 0%, ${env.tint} 46%, rgba(5,7,12,0.22) 100%)`,
        }}
        className="absolute inset-0"
      />
      {/* Subtle floor/bottom grounding */}
      <div
        style={{
          background:
            'linear-gradient(180deg, rgba(5,7,12,0.35) 0%, transparent 24%, transparent 68%, rgba(5,7,12,0.92) 100%)',
        }}
        className="absolute inset-0"
      />
    </div>
  );
}
