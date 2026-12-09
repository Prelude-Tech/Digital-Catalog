import { Link } from 'react-router-dom';
import { ArrowUpRight, Eye } from 'lucide-react';
import { ProductSurface, GlassSurface, GlassPill } from '../glass/GlassPrimitives';

const formatPrice = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

export default function ProductCard({ product, onQuickView, featured = false }) {
  const {
    _id,
    product_name,
    category,
    sub_category,
    price,
    fabric,
    image_path,
    sizes_available = [],
    product_number,
    description,
    is_active,
  } = product;

  const available = is_active !== false;

  return (
    <ProductSurface
      as="article"
      className={`group flex flex-col h-full ${featured ? 'sm:col-span-2 lg:col-span-2' : ''}`}
    >
      {/* Visual Stage */}
      <div className={`relative overflow-hidden bg-[#111B2D]/45 ${featured ? 'aspect-[16/10]' : 'aspect-[3/4]'}`}>
        <Link to={`/product/${_id}`} className="block w-full h-full">
          {image_path ? (
            <img
              src={image_path}
              alt={product_name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full ld-silk-weave flex flex-col items-center justify-center p-6 text-center">
              <span className="ld-display italic text-xl text-[#4F7CFF]">Dress Catalog</span>
            </div>
          )}
        </Link>

        {/* Clear Glass Floating Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
          <GlassPill>{sub_category || category}</GlassPill>
          {!available ? <GlassPill active>Unavailable</GlassPill> : null}
        </div>

        {/* Clear Glass Quick View Trigger */}
        {onQuickView ? (
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product_name}`}
            className="absolute top-3 right-3 z-10 min-w-[42px] min-h-[42px] rounded-full lg-surface lg-surface--clear lg-interactive inline-flex items-center justify-center text-[#F3F6FA] hover:text-[#4F7CFF] cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
        ) : null}

        {/* Clear Glass Subtle Bottom Caption on Featured */}
        {featured ? (
          <GlassSurface
            material="dark-clear"
            className="hidden sm:flex absolute bottom-3 left-3 right-3 z-10 rounded-2xl px-4 py-2.5 items-center justify-between gap-3"
          >
            <span className="ld-mono text-[11px] tracking-normal">Featured Edition</span>
            <span className="ld-mono text-[11px] opacity-85">{product_number || 'Catalog'}</span>
          </GlassSurface>
        ) : null}
      </div>

      {/* Glass Metadata Panel */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between text-[#F3F6FA]">
        <Link to={`/product/${_id}`} className="block space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="ld-mono text-[10px] tracking-normal text-[#A9B7FF]">{category}</span>
            {fabric ? (
              <span className="ld-display italic text-sm text-white/65 truncate">{fabric}</span>
            ) : null}
          </div>

          <h3 className="ld-display text-xl sm:text-2xl text-white group-hover:text-[#A9B7FF] line-clamp-2 leading-tight transition-colors">
            {product_name}
          </h3>

          {description ? (
            <p className="text-xs text-white/65 line-clamp-2 leading-relaxed">
              {description}
            </p>
          ) : null}

          {sizes_available.length > 0 ? (
            <div className="flex flex-wrap gap-1 pt-1">
              {sizes_available.slice(0, 4).map((size) => (
                <span
                  key={size}
                  className="ld-mono text-[10px] bg-white/10 border border-white/15 text-white/90 px-2 py-0.5 rounded-full"
                >
                  {size}
                </span>
              ))}
              {sizes_available.length > 4 ? (
                <span className="ld-mono text-[10px] text-white/60 self-center">
                  +{sizes_available.length - 4}
                </span>
              ) : null}
            </div>
          ) : null}
        </Link>

        <div className="pt-3 mt-4 border-t border-white/12 flex items-center justify-between gap-2">
          <span className="ld-type-price text-lg font-semibold text-[#F3F6FA]">
            {formatPrice(price)}
          </span>
          <Link
            to={`/product/${_id}`}
            className="inline-flex items-center gap-1 ld-mono text-[11px] tracking-normal text-white/80 hover:text-white transition-colors"
          >
            Inspect <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </ProductSurface>
  );
}
