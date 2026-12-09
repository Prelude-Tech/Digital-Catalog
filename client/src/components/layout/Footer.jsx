import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GlassButton, GlassSurface } from '../glass/GlassPrimitives';

const CLOTH_BANNER_ASCII =
  '░▒▓█  DRESS CATALOG  ·  WARP × WEFT  ·  THE STRUCTURE  ·  THE FLOW  ·  THE PLAYGROUND  ·  ORDERED SILK ARCHIVE  █▓▒░';

export default function Footer() {
  const footerRef = useRef(null);
  const [cursor, setCursor] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e) => {
    const rect = footerRef.current?.getBoundingClientRect();
    if (!rect) return;
    setCursor({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <footer
      ref={footerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCursor((prev) => ({ ...prev, active: false }))}
      className="relative mt-auto overflow-hidden border-t border-white/10 bg-[#05070C]/90 backdrop-blur-xl text-[#AAB4C4]"
    >
      {/* Interactive Woven Cloth Texture + Circular Cursor Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(169, 183, 255, 0.06) 0px, rgba(169, 183, 255, 0.06) 1px, transparent 1px, transparent 6px), repeating-linear-gradient(90deg, rgba(169, 183, 255, 0.06) 0px, rgba(169, 183, 255, 0.06) 1px, transparent 1px, transparent 6px)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: cursor.active ? 1 : 0,
          background: `radial-gradient(280px circle at ${cursor.x}px ${cursor.y}px, rgba(169, 183, 255, 0.20), rgba(79, 124, 255, 0.06) 45%, transparent 75%)`,
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 text-xl ld-display font-medium text-[#F3F6FA]" aria-label="Dress Catalog Home">
              <span className="w-6 h-6 rounded-md bg-[#111B2D] border border-[#4F7CFF]/40 text-[#A9B7FF] inline-flex items-center justify-center ld-mono text-[11px]">
                D
              </span>
              <span>Dress Catalog</span>
            </Link>
            <p className="text-sm text-[#AAB4C4] max-w-sm leading-relaxed">
              Apparel and dress archive with live category, fabric, colour, and silhouette filtering across Men, Women, and Kids.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/women">
                <GlassButton variant="primary">
                  Browse Women <ArrowRight className="w-3.5 h-3.5" />
                </GlassButton>
              </Link>
              <Link to="/men">
                <GlassButton variant="secondary">Browse Men</GlassButton>
              </Link>
            </div>
          </div>

          {/* Collections */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="ld-type-meta text-[#A9B7FF]">Environments</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/men" className="hover:text-[#F3F6FA] transition-colors">Men — The Structure</Link></li>
              <li><Link to="/women" className="hover:text-[#F3F6FA] transition-colors">Women — The Flow</Link></li>
              <li><Link to="/kids" className="hover:text-[#F3F6FA] transition-colors">Kids — The Playground</Link></li>
              <li><Link to="/women/Sarees" className="hover:text-[#F3F6FA] transition-colors">Women / Sarees</Link></li>
              <li><Link to="/men/Shirt" className="hover:text-[#F3F6FA] transition-colors">Men / Shirts</Link></li>
            </ul>
          </div>

          {/* Admin */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="ld-type-meta text-[#A9B7FF]">Administration</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <GlassSurface
                  as={Link}
                  to="/admin/login"
                  material="clear"
                  interactive
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs text-[#F3F6FA]"
                >
                  <span>Staff &amp; Admin Login</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#A9B7FF]" />
                </GlassSurface>
              </li>
            </ul>
          </div>
        </div>

        {/* Full-width woven ASCII strip */}
        <div className="py-5 border-b border-white/10 overflow-hidden">
          <p
            aria-hidden="true"
            className="ld-mono text-[11px] tracking-[0.18em] text-[#A9B7FF]/45 whitespace-nowrap text-center select-none"
          >
            {CLOTH_BANNER_ASCII}
          </p>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#687386]">
          <span>&copy; {new Date().getFullYear()} Dress Catalog</span>
          <span className="ld-mono">Future Archive · Men · Women · Kids</span>
        </div>
      </div>
    </footer>
  );
}
