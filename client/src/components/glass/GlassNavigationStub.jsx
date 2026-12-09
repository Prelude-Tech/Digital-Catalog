import { GlassSurface } from './GlassPrimitives';

export function GlassNavigation({ children, className = '' }) {
  return (
    <div className={`sticky top-3 z-40 px-3 sm:px-6 lg:px-10 pointer-events-none ${className}`}>
      <div
        glass=""
        className="max-w-7xl mx-auto rounded-full px-5 sm:px-6 h-14 flex items-center justify-between gap-3 pointer-events-auto border border-white/15 backdrop-blur-xl"
        style={{
          '--glass-tint': 'rgba(8, 11, 18, 0.36)',
          '--glass-frost': 0.35,
          '--glass-ior': 1.5,
        }}
      >
        {children}
      </div>
    </div>
  );
}
