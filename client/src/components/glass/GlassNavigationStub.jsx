import { GlassSurface } from './GlassPrimitives';

export function GlassNavigation({ children, className = '' }) {
  return (
    <div className={`sticky top-3 z-40 px-3 sm:px-6 lg:px-10 pointer-events-none ${className}`}>
      <GlassSurface
        material="clear"
        className="max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 h-14 flex items-center justify-between gap-3 pointer-events-auto"
      >
        {children}
      </GlassSurface>
    </div>
  );
}
