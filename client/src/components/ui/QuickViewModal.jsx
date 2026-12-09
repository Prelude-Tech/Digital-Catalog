import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GlassModal, GlassButton, GlassPill, GlassSurface } from '../glass/GlassPrimitives';

const formatINR = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

export default function QuickViewModal({ product, onClose }) {
  const [copied, setCopied] = useState(false);

  if (!product) return null;

  const isAvailable = product.is_active !== false;

  return (
    <GlassModal
      open={Boolean(product)}
      onClose={onClose}
      eyebrow={`${product.category} // ${product.sub_category}`}
      title={product.product_name}
      maxWidth="max-w-3xl"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <GlassSurface
          material="clear"
          className="md:col-span-5 aspect-[3/4] rounded-[18px] overflow-hidden"
        >
          {product.image_path ? (
            <img
              src={product.image_path}
              alt={product.product_name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full ld-silk-weave flex flex-col items-center justify-center p-6 text-center">
              <span className="ld-display italic text-lg text-[#4F7CFF]">Dress Catalog</span>
            </div>
          )}
        </GlassSurface>

        <div className="md:col-span-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="ld-type-price text-2xl font-semibold text-[#4F7CFF]">
              {formatINR(product.price)}
            </span>
            <GlassPill active={!isAvailable}>
              {isAvailable ? 'Available' : 'Unavailable'}
            </GlassPill>
          </div>

          <GlassSurface
            material="clear"
            className="p-3.5 rounded-2xl flex items-center justify-between gap-3 text-xs"
          >
            <span className="ld-mono tracking-normal text-[#AAB4C4]">Fabric</span>
            <span className="font-semibold text-[#F3F6FA]">{product.fabric || 'Standard'}</span>
          </GlassSurface>

          {product.description ? (
            <p className="text-sm text-[#AAB4C4] leading-relaxed line-clamp-3">
              {product.description}
            </p>
          ) : null}

          {product.sizes_available?.length > 0 ? (
            <div className="space-y-2">
              <span className="ld-mono text-[11px] tracking-normal text-[#AAB4C4] block">
                Available Sizes
              </span>
              <div className="flex flex-wrap gap-2">
                {product.sizes_available.map((size) => (
                  <span
                    key={size}
                    className="min-h-[34px] px-3.5 inline-flex items-center rounded-full ld-mono text-xs lg-surface lg-surface--clear text-[#F3F6FA]"
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <GlassButton
              variant="primary"
              onClick={() => {
                navigator.clipboard?.writeText(`${product.product_name} (${product.product_number || product._id})`).catch(() => {});
                setCopied(true);
                setTimeout(() => setCopied(false), 1500);
              }}
              className="flex-1"
            >
              {copied ? 'SKU Copied' : 'Copy Item SKU'}
            </GlassButton>

            <Link
              to={`/product/${product._id}`}
              onClick={onClose}
              className="min-h-[44px] px-5 rounded-full lg-surface lg-surface--clear lg-interactive inline-flex items-center gap-1.5 text-xs font-semibold text-[#F3F6FA]"
            >
              Full Details <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="pt-3 border-t border-[#F3F6FA]/10 flex items-center justify-between">
            <span className="ld-mono text-[11px] text-[#AAB4C4]">
              {product.product_number || 'Catalog Item'}
            </span>
          </div>
        </div>
      </div>
    </GlassModal>
  );
}
