import { useState } from 'react';
import { SlidersHorizontal, Check } from 'lucide-react';
import { GlassSurface, GlassDrawer, GlassButton } from '../glass/GlassPrimitives';

const SUB_CATEGORIES = [
  'Saree', 'Lehenga', 'Kurta', 'Dress', 'Blazer', 'Suit',
  'Shirt', 'Pant', 'Skirt', 'Jacket', 'Shorts', 'Hoodie', 'T-Shirt',
  'Jeans', 'Leggings', 'Sweatshirt',
];

const PRICE_RANGES = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-5000', label: 'Under ₹5,000' },
  { id: '5000-15000', label: '₹5,000 – ₹15,000' },
  { id: '15000-35000', label: '₹15,000 – ₹35,000' },
  { id: 'above-35000', label: '₹35,000+' },
];

const COLOUR_OPTIONS = [
  { id: 'all', label: 'All Colours' },
  { id: 'mulberry', label: 'Mulberry & Wine' },
  { id: 'ivory', label: 'Ivory & Cream' },
  { id: 'copper', label: 'Copper & Rust' },
  { id: 'olive', label: 'Olive & Emerald' },
  { id: 'ink', label: 'Charcoal & Black' },
  { id: 'rose', label: 'Dusty Rose & Gold' },
];

const OCCASION_OPTIONS = [
  { id: 'all', label: 'All Occasions' },
  { id: 'bridal', label: 'Bridal & Wedding' },
  { id: 'festive', label: 'Festive & Ceremony' },
  { id: 'everyday', label: 'Everyday & Work' },
  { id: 'contemporary', label: 'Contemporary & Evening' },
];

export default function FilterSidebar({
  selectedSubCategory,
  onSubCategoryChange,
  filters,
  onFiltersChange,
  availableFabrics = [],
  onResetAll,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const activeFilterCount = [
    selectedSubCategory,
    filters.price !== 'all' ? filters.price : '',
    filters.colour !== 'all' ? filters.colour : '',
    filters.fabric !== 'all' ? filters.fabric : '',
    filters.occasion !== 'all' ? filters.occasion : '',
    filters.availability !== 'available' ? filters.availability : '',
  ].filter(Boolean).length;

  const updateFilter = (key, value) => {
    onFiltersChange({ ...filters, [key]: value });
  };

  const renderFilterSections = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-white/12">
        <h3 className="ld-type-meta text-[#A9B7FF]">Refine Archive</h3>
        {activeFilterCount > 0 ? (
          <button
            type="button"
            onClick={() => {
              onResetAll?.();
              setMobileOpen(false);
            }}
            className="ld-mono text-[11px] text-[#A9B7FF] hover:underline cursor-pointer min-h-[36px]"
          >
            Reset ({activeFilterCount})
          </button>
        ) : null}
      </div>

      {/* Availability */}
      <div className="space-y-2">
        <h4 className="ld-mono text-[11px] tracking-normal text-white/60">
          Availability
        </h4>
        <div className="grid grid-cols-2 gap-1.5">
          {[
            { id: 'available', label: 'Available' },
            { id: 'all', label: 'Show All' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updateFilter('availability', opt.id)}
              className={`min-h-[40px] px-2.5 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                filters.availability === opt.id
                  ? 'bg-[#F3F6FA] border-[#F3F6FA] text-[#080B12]'
                  : 'bg-white/5 border-white/15 text-[#F3F6FA]/85 hover:bg-white/12'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price */}
      <div className="space-y-2">
        <h4 className="ld-mono text-[11px] tracking-normal text-white/60">
          Price (INR)
        </h4>
        <div className="space-y-1">
          {PRICE_RANGES.map((range) => (
            <button
              key={range.id}
              type="button"
              onClick={() => updateFilter('price', range.id)}
              className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                filters.price === range.id
                  ? 'bg-[#F3F6FA] text-[#080B12]'
                  : 'text-[#F3F6FA]/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{range.label}</span>
              {filters.price === range.id ? <Check className="w-3.5 h-3.5" /> : null}
            </button>
          ))}
        </div>
      </div>

      {/* Fabric */}
      <div className="space-y-2">
        <h4 className="ld-mono text-[11px] tracking-normal text-white/60">
          Fabric &amp; Weave
        </h4>
        <div className="space-y-1 max-h-48 overflow-y-auto pr-1">
          {['all', ...availableFabrics].map((fabric) => {
            const label = fabric === 'all' ? 'All Fabrics' : fabric;
            const active = filters.fabric === fabric;
            return (
              <button
                key={fabric}
                type="button"
                onClick={() => updateFilter('fabric', fabric)}
                className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F3F6FA] text-[#080B12]'
                    : 'text-[#F3F6FA]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="truncate">{label}</span>
                {active ? <Check className="w-3.5 h-3.5 shrink-0" /> : null}
              </button>
            );
          })}
        </div>
      </div>

      {/* Colour */}
      <div className="space-y-2">
        <h4 className="ld-mono text-[11px] tracking-normal text-white/60">
          Colour Note
        </h4>
        <div className="space-y-1">
          {COLOUR_OPTIONS.map((col) => (
            <button
              key={col.id}
              type="button"
              onClick={() => updateFilter('colour', col.id)}
              className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                filters.colour === col.id
                  ? 'bg-[#F3F6FA] text-[#080B12]'
                  : 'text-[#F3F6FA]/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{col.label}</span>
              {filters.colour === col.id ? <Check className="w-3.5 h-3.5" /> : null}
            </button>
          ))}
        </div>
      </div>

      {/* Occasion */}
      <div className="space-y-2">
        <h4 className="ld-mono text-[11px] tracking-normal text-white/60">
          Occasion
        </h4>
        <div className="space-y-1">
          {OCCASION_OPTIONS.map((occ) => (
            <button
              key={occ.id}
              type="button"
              onClick={() => updateFilter('occasion', occ.id)}
              className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                filters.occasion === occ.id
                  ? 'bg-[#F3F6FA] text-[#080B12]'
                  : 'text-[#F3F6FA]/80 hover:bg-white/10 hover:text-white'
              }`}
            >
              <span>{occ.label}</span>
              {filters.occasion === occ.id ? <Check className="w-3.5 h-3.5" /> : null}
            </button>
          ))}
        </div>
      </div>

      {/* Style / Garment Silhouette */}
      <div className="space-y-2 pt-2 border-t border-white/12">
        <h4 className="ld-mono text-[11px] tracking-normal text-white/60">
          Silhouette Style
        </h4>
        <div className="space-y-1 max-h-56 overflow-y-auto pr-1">
          <button
            type="button"
            onClick={() => {
              onSubCategoryChange('');
              setMobileOpen(false);
            }}
            className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors cursor-pointer ${
              !selectedSubCategory
                ? 'bg-[#F3F6FA] text-[#080B12]'
                : 'text-[#F3F6FA]/80 hover:bg-white/10 hover:text-white'
            }`}
          >
            <span>All Silhouettes</span>
            {!selectedSubCategory ? <Check className="w-3.5 h-3.5" /> : null}
          </button>
          {SUB_CATEGORIES.map((sub) => {
            const active =
              selectedSubCategory?.toLowerCase() === sub.toLowerCase();
            return (
              <button
                key={sub}
                type="button"
                onClick={() => {
                  onSubCategoryChange(sub);
                  setMobileOpen(false);
                }}
                className={`w-full min-h-[40px] px-3 rounded-xl text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#F3F6FA] text-[#080B12]'
                    : 'text-[#F3F6FA]/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{sub}</span>
                {active ? <Check className="w-3.5 h-3.5" /> : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden w-full flex items-center justify-between mb-4">
        <GlassButton
          variant="secondary"
          onClick={() => setMobileOpen(true)}
        >
          <SlidersHorizontal className="w-4 h-4 text-[#A9B7FF]" />
          <span>Filters</span>
          {activeFilterCount > 0 ? (
            <span className="ld-mono text-[10px] px-2 py-0.5 rounded-full bg-white text-[#080B12]">
              {activeFilterCount}
            </span>
          ) : null}
        </GlassButton>
      </div>

      <aside className="hidden lg:block w-72 shrink-0 sticky top-24">
        <div
          glass=""
          className="rounded-[24px] p-5"
          style={{
            '--glass-tint': 'rgba(255, 255, 255, 0.04)',
            '--glass-ior': 1.5,
            '--glass-frost': 0.16,
          }}
        >
          {renderFilterSections()}
        </div>
      </aside>

      <GlassDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        eyebrow="Refine"
        title="Catalog Filters"
      >
        {renderFilterSections()}
      </GlassDrawer>
    </>
  );
}
