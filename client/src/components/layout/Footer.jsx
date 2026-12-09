import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const FOOTER_ASCII = String.raw`
        ╭───────────╮
        │  ╱╲   ╱╲  │      ░░▒▒▓▓  DRESS CATALOG  ▓▓▒▒░░
     ╭──┴─╱──╲─╱──╲─┴──╮   ───────────────────────────────
    ╱    ╱    ╳    ╲    ╲  [01] MEN   · THE STRUCTURE
   ╱____╱    ╱ ╲    ╲____╲ [02] WOMEN · THE FLOW
        │   ╱   ╲   │      [03] KIDS  · THE PLAYGROUND
        │  ╱     ╲  │
        │ ╱░░░░░░░╲ │      ░▒▓█  ORDERED SILK ARCHIVE  █▓▒░
        │╱▒▒▒▒▒▒▒▒▒╲│
        ╰───────────╯
`;

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-white/10 text-[#AAB4C4]">
      <liquid-glass
        backdrop="/assets/images/dc-hero-editorial.jpg"
        dim=".80"
        style={{ display: 'block' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14">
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
                <Link
                  to="/women"
                  glass=""
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#F3F6FA]"
                  style={{
                    '--glass-tint': 'rgba(255, 255, 255, 0.08)',
                    '--glass-ior': 1.5,
                    '--glass-frost': 0.08,
                    '--glass-pull': 12,
                  }}
                >
                  Browse Women <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  to="/men"
                  glass=""
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#F3F6FA]"
                  style={{
                    '--glass-tint': 'rgba(255, 255, 255, 0.04)',
                    '--glass-ior': 1.5,
                    '--glass-frost': 0.1,
                    '--glass-pull': 12,
                  }}
                >
                  Browse Men
                </Link>
              </div>
            </div>

            {/* Collections */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="ld-type-meta text-[#A9B7FF]">Environments</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/men" className="hover:text-[#F3F6FA] transition-colors">Men — The Structure</Link></li>
                <li><Link to="/women" className="hover:text-[#F3F6FA] transition-colors">Women — The Flow</Link></li>
                <li><Link to="/kids" className="hover:text-[#F3F6FA] transition-colors">Kids — The Playground</Link></li>
                <li><Link to="/women/Sarees" className="hover:text-[#F3F6FA] transition-colors">Women / Sarees</Link></li>
                <li><Link to="/men/Shirt" className="hover:text-[#F3F6FA] transition-colors">Men / Shirts</Link></li>
              </ul>
            </div>

            {/* Admin + Dithered ASCII Art */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="ld-type-meta text-[#A9B7FF]">Administration</h4>
              <div>
                <Link
                  to="/admin/login"
                  glass=""
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#F3F6FA]"
                  style={{
                    '--glass-tint': 'rgba(255, 255, 255, 0.06)',
                    '--glass-ior': 1.5,
                    '--glass-frost': 0.1,
                    '--glass-pull': 12,
                  }}
                >
                  <span>Staff &amp; Admin Login</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#A9B7FF]" />
                </Link>
              </div>
              <pre
                aria-hidden="true"
                className="ld-mono text-[10px] leading-[1.35] text-[#A9B7FF]/80 overflow-x-auto select-none pt-1"
              >
                {FOOTER_ASCII}
              </pre>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#687386]">
            <span>&copy; {new Date().getFullYear()} Dress Catalog</span>
            <span className="ld-mono">Future Archive · Men · Women · Kids</span>
          </div>
        </div>
      </liquid-glass>
    </footer>
  );
}
