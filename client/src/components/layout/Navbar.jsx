import { useEffect, useMemo, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Search, User, LogOut, ArrowUpRight } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useProducts } from '../../hooks/useProducts';
import {
  GlassNavigation,
  GlassSurface,
  GlassDrawer,
  GlassModal,
  GlassSearch,
} from '../glass/GlassPrimitives';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Men', to: '/men' },
  { label: 'Women', to: '/women' },
  { label: 'Kids', to: '/kids' },
  { label: 'All Catalog', to: '/category/all' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const { isAuthenticated, user, logout } = useAuth();
  const { products, fetchProducts } = useProducts();
  const navigate = useNavigate();

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (searchOpen && products.length === 0) {
      fetchProducts({ is_active: true, limit: 60 });
    }
  }, [searchOpen, products.length, fetchProducts]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products
      .filter((p) =>
        [p.product_name, p.category, p.sub_category, p.fabric, p.product_number]
          .filter(Boolean)
          .some((f) => f.toLowerCase().includes(q))
      )
      .slice(0, 8);
  }, [products, query]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[200] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#682E3B] focus:text-[#FFFCF6] focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <GlassNavigation>
        {/* Brand Wordmark */}
        <Link to="/" className="inline-flex items-center gap-2.5 shrink-0 min-h-[40px]" aria-label="Dress Catalog Home">
          <span className="w-7 h-7 rounded-lg bg-[#111B2D] border border-[#4F7CFF]/40 text-[#A9B7FF] inline-flex items-center justify-center ld-mono text-xs font-medium">
            D
          </span>
          <span className="ld-display text-base sm:text-lg font-medium tracking-tight text-[#F3F6FA]">
            Dress Catalog
          </span>
        </Link>

        {/* Desktop Clear-Glass Navigation Links */}
        <ul className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative inline-flex items-center px-3.5 py-2 rounded-full text-xs font-medium tracking-wide transition-colors ${
                    isActive
                      ? 'text-[#F3F6FA]'
                      : 'text-[#AAB4C4] hover:text-[#F3F6FA]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive ? (
                      <motion.span
                        layoutId="navbar-pill-indicator"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/12 border border-white/15"
                        aria-hidden="true"
                      />
                    ) : null}
                    <span className="relative z-10">{link.label}</span>
                  </>
                )}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Controls: Clear Glass Search + Admin */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            glass=""
            onClick={() => setSearchOpen(true)}
            aria-label="Open catalog search"
            className="min-h-[36px] px-3.5 rounded-full border border-white/15 inline-flex items-center gap-2 text-xs text-[#F3F6FA] cursor-pointer"
            style={{
              '--glass-tint': 'rgba(255, 255, 255, 0.05)',
              '--glass-ior': 1.5,
              '--glass-frost': 0.12,
              '--glass-pull': 10,
            }}
          >
            <Search className="w-3.5 h-3.5 text-[#A9B7FF]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden md:inline ld-mono text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-[#AAB4C4]">
              ⌘K
            </kbd>
          </button>

          {isAuthenticated && user ? (
            <div className="hidden md:flex items-center gap-1.5">
              <Link
                to={user.role === 'master_admin' ? '/admin/dashboard' : '/admin/secondary'}
                className="min-h-[36px] px-3.5 rounded-lg bg-[#F3F6FA] text-[#080B12] text-xs font-medium inline-flex items-center gap-1.5"
              >
                <User className="w-3.5 h-3.5" />
                <span>{user.username}</span>
              </Link>
              <GlassSurface
                as="button"
                type="button"
                material="clear"
                interactive
                onClick={logout}
                aria-label="Sign out"
                className="min-w-[36px] min-h-[36px] rounded-lg inline-flex items-center justify-center text-[#AAB4C4] hover:text-[#F3F6FA] cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </GlassSurface>
            </div>
          ) : (
            <Link
              to="/admin/login"
              glass=""
              className="hidden sm:inline-flex min-h-[36px] px-3.5 items-center gap-1.5 rounded-full border border-white/15 text-xs font-medium text-[#F3F6FA]"
              style={{
                '--glass-tint': 'rgba(255, 255, 255, 0.05)',
                '--glass-ior': 1.5,
                '--glass-frost': 0.12,
                '--glass-pull': 10,
              }}
            >
              <User className="w-3.5 h-3.5 text-[#A9B7FF]" />
              <span>Admin</span>
            </Link>
          )}

          {/* Mobile Drawer Trigger */}
          <GlassSurface
            as="button"
            type="button"
            material="clear"
            interactive
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden min-w-[38px] min-h-[38px] rounded-lg inline-flex items-center justify-center text-[#F3F6FA] cursor-pointer"
          >
            <Menu className="w-4 h-4" />
          </GlassSurface>
        </div>
      </GlassNavigation>

      {/* Mobile Frosted Navigation Drawer */}
      <GlassDrawer open={menuOpen} onClose={() => setMenuOpen(false)} eyebrow="Navigation" title="Dress Catalog">
        <nav className="flex flex-col gap-2">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.label}
              to={link.to}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#111B2D] text-[#A9B7FF] border border-[#4F7CFF]/35'
                    : 'text-[#AAB4C4] hover:text-[#F3F6FA] hover:bg-white/5'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <Link
            to={
              isAuthenticated && user
                ? user.role === 'master_admin'
                  ? '/admin/dashboard'
                  : '/admin/secondary'
                : '/admin/login'
            }
            onClick={() => setMenuOpen(false)}
            className="mt-4 px-4 py-3 rounded-full bg-[#682E3B] text-[#FFFCF6] text-center text-xs font-semibold"
          >
            {isAuthenticated && user ? `Admin: ${user.username}` : 'Staff & Admin Login'}
          </Link>
        </nav>
      </GlassDrawer>

      {/* Floating Frosted Glass Search Modal */}
      <GlassModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        eyebrow="Catalog Search"
        title="Find a Piece"
        maxWidth="max-w-2xl"
      >
        <div className="space-y-4">
          <GlassSearch value={query} onChange={setQuery} placeholder="Search by name, category, fabric, or SKU..." />
          <div className="divide-y divide-[#211B1B]/10 max-h-[50dvh] overflow-y-auto">
            {results.length === 0 ? (
              <p className="py-8 text-center text-xs ld-mono text-[#645B51]">No matching items in catalog</p>
            ) : (
              results.map((item) => (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => {
                    setSearchOpen(false);
                    navigate(`/product/${item._id}`);
                  }}
                  className="w-full py-3 px-2 flex items-center justify-between gap-3 text-left hover:bg-white/40 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <GlassSurface material="clear" className="w-11 h-14 rounded-lg overflow-hidden shrink-0">
                      {item.image_path ? (
                        <img src={item.image_path} alt={item.product_name} className="w-full h-full object-cover" />
                      ) : null}
                    </GlassSurface>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#211B1B] truncate">{item.product_name}</p>
                      <p className="ld-mono text-[11px] text-[#645B51]">
                        {item.category} · {item.sub_category} {item.fabric ? `· ${item.fabric}` : ''}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#682E3B] shrink-0" />
                </button>
              ))
            )}
          </div>
        </div>
      </GlassModal>
    </>
  );
}
