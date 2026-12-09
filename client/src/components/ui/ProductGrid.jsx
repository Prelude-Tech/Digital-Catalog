import ProductCard from './ProductCard';
import SkeletonCard from './SkeletonCard';
import { GlassSurface, GlassButton } from '../glass/GlassPrimitives';

export default function ProductGrid({
  products = [],
  loading = false,
  skeletonCount = 8,
  onQuickView,
  onResetFilters,
}) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!loading && products.length === 0) {
    return (
      <div
        glass=""
        className="flex flex-col items-center justify-center py-20 px-6 text-center rounded-[24px]"
        style={{
          '--glass-tint': 'rgba(255, 255, 255, 0.04)',
          '--glass-ior': 1.5,
          '--glass-frost': 0.16,
        }}
      >
        <h3 className="ld-display text-2xl text-[#F3F6FA] mb-2">
          No matching garments in this selection
        </h3>
        <p className="text-sm text-white/65 max-w-md mb-6">
          Adjust your fabric, price, or style filters to explore more silhouettes from our live catalog.
        </p>
        {onResetFilters ? (
          <button
            type="button"
            glass=""
            onClick={onResetFilters}
            className="min-h-[40px] px-5 rounded-full text-sm font-medium text-[#F3F6FA] cursor-pointer"
            style={{
              '--glass-tint': 'rgba(255, 255, 255, 0.08)',
              '--glass-ior': 1.5,
              '--glass-frost': 0.1,
              '--glass-pull': 14,
            }}
          >
            Reset All Filters
          </button>
        ) : null}
      </div>
    );
  }

  const showFeaturedLead = products.length >= 4;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {products.map((product, index) => (
        <ProductCard
          key={product._id}
          product={product}
          onQuickView={onQuickView}
          featured={showFeaturedLead && index === 0}
        />
      ))}
    </div>
  );
}
