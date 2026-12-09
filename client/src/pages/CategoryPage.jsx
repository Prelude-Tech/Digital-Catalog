import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SeoHead from '../components/seo/SeoHead';
import ProductGrid from '../components/ui/ProductGrid';
import FilterSidebar from '../components/ui/FilterSidebar';
import QuickViewModal from '../components/ui/QuickViewModal';
import { GlassSurface, GlassPill, CategoryControl } from '../components/glass/GlassPrimitives';
import { useProducts } from '../hooks/useProducts';
import { subscribeToCatalogUpdates } from '../lib/broadcast';

const SAREE_COLLECTIONS = [
  { id: 'all-sarees', label: 'All Sarees', sub: 'Saree', keyword: '' },
  { id: 'silk', label: 'Silk Sarees', sub: 'Saree', keyword: 'silk' },
  { id: 'cotton', label: 'Cotton Sarees', sub: 'Saree', keyword: 'cotton' },
  { id: 'designer', label: 'Designer Sarees', sub: 'Saree', keyword: 'designer' },
  { id: 'bridal', label: 'Bridal Sarees', sub: 'Saree', keyword: 'bridal' },
  { id: 'festive', label: 'Festive Sarees', sub: 'Saree', keyword: 'festive' },
  { id: 'contemporary', label: 'Contemporary Sarees', sub: 'Saree', keyword: 'contemporary' },
];

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name-asc', label: 'Alphabetical (A–Z)' },
];

const INITIAL_FILTERS = {
  price: 'all',
  colour: 'all',
  fabric: 'all',
  occasion: 'all',
  sareeCollection: 'all-sarees',
  availability: 'available',
};

const COLOUR_KEYWORDS = {
  mulberry: ['mulberry', 'wine', 'maroon', 'burgundy', 'plum'],
  ivory: ['ivory', 'cream', 'off-white', 'ecru', 'white', 'beige'],
  copper: ['copper', 'rust', 'terracotta', 'burnt', 'orange', 'bronze'],
  olive: ['olive', 'emerald', 'green', 'sage', 'moss'],
  ink: ['black', 'charcoal', 'ink', 'obsidian', 'navy'],
  rose: ['rose', 'pink', 'blush', 'gold', 'zari'],
};

const OCCASION_KEYWORDS = {
  bridal: ['bridal', 'wedding', 'muhurtham', 'ceremon', 'kanjeevaram'],
  festive: ['festive', 'celebrat', 'puja', 'diwali', 'sangeet'],
  everyday: ['everyday', 'casual', 'daily', 'cotton', 'linen', 'work'],
  contemporary: ['contemporary', 'modern', 'minimal', 'cocktail', 'reception'],
};

export default function CategoryPage({ defaultCategory }) {
  const { categoryName, subCategory } = useParams();
  const navigate = useNavigate();
  const { products, loading, fetchProducts } = useProducts();

  const rawCat = defaultCategory || categoryName || 'Women';
  const activeCategory = rawCat.charAt(0).toUpperCase() + rawCat.slice(1).toLowerCase();

  const [selectedSubCategory, setSelectedSubCategory] = useState(subCategory || '');
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [sortBy, setSortBy] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    setSelectedSubCategory(subCategory || '');
    setFilters((prev) => ({ ...prev, sareeCollection: 'all-sarees' }));
  }, [subCategory, categoryName, defaultCategory]);

  const load = useCallback(() => {
    fetchProducts({
      category: activeCategory,
      ...(selectedSubCategory ? { sub_category: selectedSubCategory } : {}),
      ...(filters.availability === 'all' ? { is_active: undefined } : { is_active: true }),
      limit: 100,
    });
  }, [activeCategory, selectedSubCategory, filters.availability, fetchProducts]);

  useEffect(() => {
    load();
    const unsubscribe = subscribeToCatalogUpdates(() => load());
    const interval = window.setInterval(load, 10000);
    const handleFocus = () => load();
    window.addEventListener('focus', handleFocus);

    return () => {
      unsubscribe();
      window.clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [load]);

  const handleSubCategoryChange = (sub) => {
    setSelectedSubCategory(sub);
    if (sub) {
      navigate(`/${activeCategory.toLowerCase()}/${sub.toLowerCase()}`);
    } else {
      navigate(`/${activeCategory.toLowerCase()}`);
    }
  };

  const handleSareeCollectionClick = (col) => {
    setFilters((prev) => ({ ...prev, sareeCollection: col.id }));
    if (selectedSubCategory.toLowerCase() !== 'saree' && selectedSubCategory.toLowerCase() !== 'sarees') {
      handleSubCategoryChange('Sarees');
    }
  };

  const availableFabrics = useMemo(() => {
    const set = new Set();
    products.forEach((p) => {
      if (p.fabric) set.add(p.fabric);
    });
    return Array.from(set).sort();
  }, [products]);

  const filteredAndSortedProducts = useMemo(() => {
    const list = products.filter((item) => {
      if (filters.availability === 'available' && item.is_active === false) {
        return false;
      }

      const price = Number(item.price) || 0;
      if (filters.price === 'under-5000' && price >= 5000) return false;
      if (filters.price === '5000-15000' && (price < 5000 || price > 15000)) return false;
      if (filters.price === '15000-35000' && (price < 15000 || price > 35000)) return false;
      if (filters.price === 'above-35000' && price < 35000) return false;

      if (filters.fabric !== 'all' && (item.fabric || '').toLowerCase() !== filters.fabric.toLowerCase()) {
        return false;
      }

      const searchable = `${item.product_name || ''} ${item.description || ''} ${item.fabric || ''}`.toLowerCase();

      if (filters.colour !== 'all') {
        const keywords = COLOUR_KEYWORDS[filters.colour] || [];
        if (!keywords.some((kw) => searchable.includes(kw))) return false;
      }

      if (filters.occasion !== 'all') {
        const keywords = OCCASION_KEYWORDS[filters.occasion] || [];
        if (!keywords.some((kw) => searchable.includes(kw))) return false;
      }

      const sareeCol = SAREE_COLLECTIONS.find((c) => c.id === filters.sareeCollection);
      if (sareeCol && sareeCol.keyword) {
        if (!searchable.includes(sareeCol.keyword)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => (a.product_name || '').localeCompare(b.product_name || ''));
    }

    return sorted;
  }, [products, filters, sortBy]);

  const handleResetAll = () => {
    setFilters(INITIAL_FILTERS);
    setSortBy('featured');
    if (selectedSubCategory) {
      handleSubCategoryChange('');
    }
  };

  return (
    <div className="min-h-screen flex flex-col text-[#F3F6FA]">
      <SeoHead
        title={`${activeCategory}${selectedSubCategory ? ` ${selectedSubCategory}` : ' Collection'}`}
        description={`Explore ${activeCategory} ${selectedSubCategory || 'garments'} in the Dress Catalog.`}
        path={`/${activeCategory.toLowerCase()}${selectedSubCategory ? `/${selectedSubCategory.toLowerCase()}` : ''}`}
        structuredData={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${window.location.origin}/` },
            { '@type': 'ListItem', position: 2, name: activeCategory, item: `${window.location.origin}/${activeCategory.toLowerCase()}` },
          ],
        }}
      />
      <Navbar />

      <main id="main-content" className="flex-1 w-full">
        <liquid-glass
          backdrop={
            activeCategory === 'Men'
              ? '/assets/images/dc-men-editorial.jpg'
              : activeCategory === 'Women'
                ? '/assets/images/dc-women-editorial.jpg'
                : '/assets/images/dc-hero-editorial.jpg'
          }
          dim=".64"
          style={{ display: 'block', minHeight: '100%' }}
        >
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 ld-mono text-xs tracking-normal text-[#AAB4C4] mb-7">
          <Link to="/" className="hover:text-[#F3F6FA] transition-colors">Home</Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#687386]" />
          <Link to={`/${activeCategory.toLowerCase()}`} className="font-medium text-[#F3F6FA]">
            {activeCategory}
          </Link>
          {selectedSubCategory ? (
            <>
              <ChevronRight className="w-3.5 h-3.5 text-[#687386]" />
              <span className="text-[#A9B7FF] capitalize">{selectedSubCategory}</span>
            </>
          ) : null}
        </nav>

        {/* Environment Header — Typography on Architectural Backdrop + Compact Glass Controls */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-white/10">
          <div className="space-y-2">
            <GlassPill>
              {activeCategory === 'Men'
                ? 'Environment // The Structure'
                : activeCategory === 'Women'
                  ? 'Environment // The Flow'
                  : activeCategory === 'Kids'
                    ? 'Environment // The Playground'
                    : 'Environment // The Archive'}
            </GlassPill>
            <h1 className="ld-type-display-lg text-[#F3F6FA]">
              {activeCategory}{' '}
              <span className="text-[#A9B7FF]">
                {selectedSubCategory || 'Collection'}
              </span>
            </h1>
            <p className="text-sm text-[#AAB4C4] max-w-xl">
              Live pieces fetched from catalog inventory with transparent pricing and fabric specifications.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div
              glass=""
              className="ld-mono text-xs px-3.5 py-2 rounded-lg text-[#F3F6FA]"
              style={{
                '--glass-tint': 'rgba(255, 255, 255, 0.04)',
                '--glass-ior': 1.5,
                '--glass-frost': 0.08,
              }}
            >
              {loading
                ? 'Loading catalog'
                : `${filteredAndSortedProducts.length} Piece${
                    filteredAndSortedProducts.length === 1 ? '' : 's'
                  }`}
            </div>
            <div
              glass=""
              className="rounded-lg"
              style={{
                '--glass-tint': 'rgba(255, 255, 255, 0.04)',
                '--glass-ior': 1.5,
                '--glass-frost': 0.08,
              }}
            >
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort catalog"
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-transparent text-xs font-medium text-[#F3F6FA] focus:outline-none cursor-pointer [&>option]:bg-[#0D1220] [&>option]:text-[#F3F6FA]"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Spatial Category & Sub-Collection Bar */}
        <div className="mb-8 space-y-3">
          <CategoryControl
            activeValue={activeCategory}
            onChange={(cat) => navigate(`/${cat.toLowerCase()}`)}
            items={['Women', 'Men', 'Kids', 'Unisex'].map((cat) => ({ value: cat, label: cat }))}
          />

          {activeCategory === 'Women' ? (
            <div className="flex flex-wrap items-center gap-2 pt-1" role="group" aria-label="Saree collections">
              {SAREE_COLLECTIONS.map((col) => {
                const active = filters.sareeCollection === col.id &&
                  (!selectedSubCategory || selectedSubCategory.toLowerCase().startsWith('saree'));
                return (
                  <button
                    key={col.id}
                    type="button"
                    onClick={() => handleSareeCollectionClick(col)}
                    className={`min-h-[36px] px-3.5 py-1.5 rounded-lg ld-mono text-[11px] cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#111B2D] text-[#A9B7FF] border border-[#4F7CFF]/40'
                        : 'fa-glass-clear text-[#AAB4C4] hover:text-[#F3F6FA]'
                    }`}
                  >
                    {col.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>

        {/* Filter Sidebar + Editorial Grid */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <FilterSidebar
            selectedSubCategory={selectedSubCategory}
            onSubCategoryChange={handleSubCategoryChange}
            filters={filters}
            onFiltersChange={setFilters}
            availableFabrics={availableFabrics}
            onResetAll={handleResetAll}
          />

          <div className="flex-1 min-w-0 w-full">
            <ProductGrid
              products={filteredAndSortedProducts}
              loading={loading}
              skeletonCount={6}
              onQuickView={setQuickViewProduct}
              onResetFilters={handleResetAll}
            />
          </div>
        </div>
          </div>
        </liquid-glass>
      </main>

      <Footer />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
}
