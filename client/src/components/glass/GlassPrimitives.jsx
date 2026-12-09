import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Search } from 'lucide-react';

const MATERIAL_CLASS = {
  clear: 'fa-glass-clear',
  soft: 'fa-glass-soft',
  regular: 'fa-glass-soft',
  smoked: 'fa-glass-soft',
  'dark-clear': 'fa-glass-clear',
  frosted: 'fa-glass-frosted',
  solid: 'fa-surface-solid',
};

/**
 * GlassSurface — Cool architectural Liquid Glass & solid surface hierarchy
 */
export function GlassSurface({
  as: Component = 'div',
  material = 'soft',
  interactive = false,
  className = '',
  style,
  children,
  ...rest
}) {
  const matClass = MATERIAL_CLASS[material] || MATERIAL_CLASS.soft;

  return (
    <Component
      className={`${matClass} ${
        interactive
          ? 'transition-[background-color,border-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(220,235,255,0.24)]'
          : ''
      } ${className}`}
      style={style}
      {...rest}
    >
      {children}
    </Component>
  );
}

/**
 * GlassButton — Architectural button hierarchy (solid primary, clear-glass secondary)
 */
export function GlassButton({
  variant = 'primary',
  backdrop,
  className = '',
  children,
  type = 'button',
  onClick,
  disabled,
  style,
  ...rest
}) {
  return (
    <liquid-glass
      backdrop={backdrop || 'aurora'}
      colors={backdrop ? undefined : '#05070C #0B1220 #111B2D #1E293B'}
      dim={backdrop ? '.58' : '.50'}
      class="rounded-full overflow-hidden inline-block"
      style={{ display: 'inline-block', height: '42px', minHeight: '42px', maxHeight: '42px' }}
    >
      <button
        type={type}
        glass=""
        onClick={onClick}
        disabled={disabled}
        className={`inline-flex items-center justify-center gap-2 h-[42px] px-5 rounded-full text-xs font-medium tracking-wide text-[#F3F6FA] cursor-pointer transition-transform duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-45 disabled:cursor-not-allowed ${className}`}
        style={{
          '--glass-tint':
            variant === 'primary'
              ? 'rgba(255, 255, 255, 0.10)'
              : 'rgba(255, 255, 255, 0.04)',
          '--glass-ior': 1.5,
          '--glass-frost': variant === 'primary' ? 0.08 : 0.1,
          '--glass-pull': 14,
          ...style,
        }}
        {...rest}
      >
        {children}
      </button>
    </liquid-glass>
  );
}

/**
 * GlassPill — Compact architectural metadata chip (used sparingly)
 */
export function GlassPill({ active = false, className = '', children, ...rest }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono tracking-normal ${
        active
          ? 'bg-[#111B2D] text-[#A9B7FF] border border-[#4F7CFF]/35'
          : 'fa-glass-clear text-[#AAB4C4]'
      } ${className}`}
      {...rest}
    >
      {children}
    </span>
  );
}

/**
 * CategoryControl — Architectural environment/category switcher
 */
export function CategoryControl({ items = [], activeValue, onChange, className = '' }) {
  return (
    <div
      glass=""
      className={`inline-flex flex-wrap items-center gap-1 p-1 rounded-xl ${className}`}
      style={{
        '--glass-tint': 'rgba(255, 255, 255, 0.04)',
        '--glass-ior': 1.5,
        '--glass-frost': 0.1,
      }}
      role="tablist"
    >
      {items.map((item) => {
        const isActive = item.value === activeValue;
        return (
          <motion.button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            whileTap={{ scale: 0.96 }}
            onClick={() => onChange(item.value)}
            className={`relative min-h-[36px] px-4 py-1.5 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
              isActive
                ? 'text-[#080B12]'
                : 'text-[#AAB4C4] hover:text-[#F3F6FA]'
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId="category-pill-indicator"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                className="absolute inset-0 rounded-lg bg-[#F3F6FA] shadow-sm"
                aria-hidden="true"
              />
            ) : null}
            <span className="relative z-10">{item.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

/**
 * GlassModal — Frosted Liquid Glass modal
 */
export function GlassModal({ open, onClose, eyebrow, title, maxWidth = 'max-w-3xl', children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[120] bg-[#05070C]/75 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`w-full ${maxWidth} max-h-[90dvh] overflow-y-auto`}
            role="dialog"
            aria-modal="true"
          >
            <liquid-glass
              backdrop="/assets/images/dc-hero-editorial.jpg"
              dim=".72"
              class="rounded-2xl overflow-hidden border border-white/15"
              style={{ display: 'block' }}
            >
              <div
                glass=""
                className="rounded-2xl p-6 sm:p-8 text-[#F3F6FA]"
                style={{
                  '--glass-tint': 'rgba(8, 11, 18, 0.35)',
                  '--glass-frost': 0.22,
                  '--glass-ior': 1.5,
                }}
              >
              <div className="flex items-start justify-between gap-4 pb-5 mb-6 border-b border-white/10">
                <div>
                  {eyebrow ? (
                    <p className="ld-mono text-xs text-[#A9B7FF] mb-1">{eyebrow}</p>
                  ) : null}
                  {title ? (
                    <h2 className="ld-display text-2xl sm:text-3xl text-[#F3F6FA]">{title}</h2>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="fa-glass-clear min-w-[38px] min-h-[38px] rounded-lg inline-flex items-center justify-center text-[#F3F6FA] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {children}
              </div>
            </liquid-glass>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

/**
 * GlassDrawer — Frosted Liquid Glass side drawer
 */
export function GlassDrawer({ open, onClose, title, eyebrow, children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[110] flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#05070C]/70 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-sm h-full p-3"
          >
            <div className="fa-glass-frosted h-full rounded-2xl p-6 overflow-y-auto text-[#F3F6FA]">
              <div className="flex items-start justify-between gap-4 pb-4 mb-5 border-b border-white/10">
                <div>
                  {eyebrow ? (
                    <p className="ld-mono text-xs text-[#A9B7FF]">{eyebrow}</p>
                  ) : null}
                  <h2 className="ld-display text-xl text-[#F3F6FA]">{title}</h2>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="fa-glass-clear min-w-[38px] min-h-[38px] rounded-lg inline-flex items-center justify-center text-[#F3F6FA] hover:bg-white/10 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {children}
            </div>
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

/**
 * GlassSearch — Frosted glass search input bar
 */
export function GlassSearch({ value, onChange, placeholder = 'Search dress, fabric, SKU', className = '' }) {
  return (
    <div className={`fa-glass-clear flex items-center gap-2.5 px-4 py-2.5 rounded-xl ${className}`}>
      <Search className="w-4 h-4 text-[#A9B7FF] shrink-0" />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-sm text-[#F3F6FA] placeholder:text-[#687386] focus:outline-none"
      />
    </div>
  );
}

/**
 * SpatialTransition — GPU-friendly entrance wrapper
 */
export function SpatialTransition({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * ProductSurface — Solid architectural product card surface (not grey glass)
 */
export function ProductSurface({ children, className = '', ...rest }) {
  return (
    <div
      className={`fa-surface-solid rounded-2xl overflow-hidden transition-[border-color,transform] duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(220,235,255,0.2)] ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export { GlassNavigation } from './GlassNavigationStub';
