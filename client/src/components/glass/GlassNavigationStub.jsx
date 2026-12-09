import { GlassSurface } from './GlassPrimitives';

export function GlassNavigation({ children, className = '' }) {
  return (
    <div className={`sticky top-3 z-40 px-3 sm:px-6 lg:px-10 pointer-events-none ${className}`}>
      <liquid-glass
        backdrop="/assets/images/dc-hero-editorial.jpg"
        dim=".78"
        class="max-w-7xl mx-auto rounded-full overflow-hidden pointer-events-auto"
        style={{ display: 'block', height: '56px', minHeight: '56px', maxHeight: '56px' }}
      >
        <div
          glass=""
          className="px-5 sm:px-6 h-14 flex items-center justify-between gap-3 rounded-full"
          style={{
            '--glass-tint': 'rgba(255, 255, 255, 0.06)',
            '--glass-frost': 0.35,
            '--glass-ior': 1.5,
            '--glass-shadow': 0,
          }}
        >
          {children}
        </div>
      </liquid-glass>
    </div>
  );
}
