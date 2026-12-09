import { GlassSurface } from './GlassPrimitives';

export function GlassNavigation({ children, className = '' }) {
  return (
    <div className={`sticky top-3 z-40 px-3 sm:px-6 lg:px-10 pointer-events-none ${className}`}>
      <div
        className="max-w-7xl mx-auto rounded-full px-5 sm:px-6 h-14 flex items-center justify-between gap-3 pointer-events-auto border border-white/18 bg-[#0B1220]/55 backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.22)]"
      >
        {children}
      </div>
    </div>
  );
}
