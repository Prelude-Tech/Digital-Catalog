import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { GlassSurface, GlassButton, GlassPill } from '../components/glass/GlassPrimitives';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Calendar,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SeoHead from '../components/seo/SeoHead';
import SkeletonCard from '../components/ui/SkeletonCard';
import {
  BayerDitherCanvas,
  CampaignFrame,
  MonogramWatermark,
} from '../components/fx/AnalogSilk';
import {
  SilkButton,
  SilkModal,
  SilkTabs,
  SilkTooltip,
  WovenBadge,
} from '../components/ui/LuxeUI';
import { useProducts } from '../hooks/useProducts';
import { subscribeToCatalogUpdates } from '../lib/broadcast';
import { triggerTrackingPulse, observeSilkReveals } from '../lib/analogSilk';

const formatINR = (price) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

const HERO_PLATES = [
  {
    code: '01',
    label: 'ARCHITECTURAL GALLERY',
    src: '/assets/images/dc-hero-editorial.jpg',
    alt: 'Minimalist concrete and brushed steel gallery with tailored blazer and flowing silk dress',
    caption: 'Gallery Study · Tailored & Silk',
  },
  {
    code: '02',
    label: 'WOMEN COLLECTION',
    src: '/assets/images/dc-women-editorial.jpg',
    alt: 'Flowing tailored emerald-slate silk dress on sculptural form with glass prism refraction',
    caption: 'Women · Evening & Drapes',
  },
  {
    code: '03',
    label: 'MEN TAILORING',
    src: '/assets/images/dc-men-editorial.jpg',
    alt: 'Tailored charcoal wool blazer over ivory cotton shirt on architectural bust',
    caption: 'Men · Structured Tailoring',
  },
];

const COLLECTIONS = [
  {
    id: 'women',
    index: 'COL // 01',
    title: 'Women Collection',
    subtitle: 'Flowing silk silhouettes, sarees, dresses & tailored studio editions.',
    to: '/women',
    image: '/assets/images/dc-women-editorial.jpg',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10] sm:aspect-[16/9]',
    styleClass: 'lg-surface lg-surface--regular lg-interactive rounded-[24px]',
  },
  {
    id: 'men',
    index: 'COL // 02',
    title: 'Men Tailoring',
    subtitle: 'Crisp wool blazers, structured shirts, kurtas & everyday separates.',
    to: '/men',
    image: '/assets/images/dc-men-editorial.jpg',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3]',
    styleClass: 'lg-surface lg-surface--regular lg-interactive rounded-[24px]',
  },
  {
    id: 'kids',
    index: 'COL // 03',
    title: 'Kids Editions',
    subtitle: 'Breathable cottons, festive sets & comfortable tailored fits.',
    to: '/kids',
    image: '/assets/images/dc-hero-editorial.jpg',
    span: 'lg:col-span-5',
    aspect: 'aspect-[4/3]',
    styleClass: 'lg-surface lg-surface--regular lg-interactive rounded-[24px]',
  },
  {
    id: 'all',
    index: 'COL // 04',
    title: 'Full Catalog Archive',
    subtitle: 'Browse every active garment across Men, Women, Kids & Unisex.',
    to: '/category/all',
    image: '/assets/images/dc-hero-editorial.jpg',
    span: 'lg:col-span-7',
    aspect: 'aspect-[16/10] sm:aspect-[16/9]',
    styleClass: 'lg-surface lg-surface--regular lg-interactive rounded-[24px]',
  },
];

const DRAPE_STYLES = [
  {
    id: 'nivi',
    label: 'Classic Nivi',
    illustration: '/assets/illustrations/drape-nivi.svg',
    origin: 'Andhra & Pan-Indian Atelier',
    pleats: '6–8 Knife Pleats',
    idealFabric: 'Mulberry Silk, Kanjeevaram, Organza',
    duration: '20 min Atelier Session',
    summary:
      'Clean waist tucking, crisp even knife pleats aligned to the ankle hem, and a calibrated diagonal pallu pinning that preserves full zari border visibility.',
  },
  {
    id: 'bengali',
    label: 'Athpourey',
    illustration: '/assets/illustrations/drape-bengali.svg',
    origin: 'Bengal Heritage',
    pleats: '2 Wide Box Pleats',
    idealFabric: 'Tant Cotton, Baluchari, Jamdani, Soft Silk',
    duration: '25 min Atelier Session',
    summary:
      'Architectural broad box pleats wrapping left-to-right with the twin-shoulder pallu sweep designed for festive gatherings, ceremony rituals, and effortless movement.',
  },
  {
    id: 'dhoti',
    label: 'Belted Dhoti',
    illustration: '/assets/illustrations/drape-dhoti-pleat.svg',
    origin: 'Contemporary Editorial',
    pleats: 'Asymmetric Cascade',
    idealFabric: 'Tissue Silk, Chanderi, Georgette, Linen',
    duration: '30 min Styling Fit',
    summary:
      'Sculptural bifurcated pleats anchored with a minimalist sash belt — pairs a six-yard heirloom textile with trousers or tailored innerwear for gallery openings and receptions.',
  },
  {
    id: 'weave',
    label: 'Warp & Weft',
    illustration: '/assets/illustrations/loom-warp-weft.svg',
    origin: 'Textiles Monograph',
    pleats: 'Tension & Fall Spec',
    idealFabric: 'Taana (Warp) × Baana (Weft)',
    duration: 'Fabric Consultation',
    summary:
      'Every drape behaves differently based on yarn twist and zari density. We match pleat width and pin tension to your saree’s exact warp-weft balance so silk never pulls.',
  },
];

const JOURNAL_ENTRIES = [
  {
    id: 'zari-memory',
    issue: 'JOURNAL // 01',
    title: 'Why Handloom Zari Remembers Every Fold',
    excerpt:
      'When pure silver-copper weft meets hand-spun mulberry silk, creasing becomes an architectural decision rather than an afterthought.',
    readTime: '4 min read',
    image: '/assets/images/fabric-macro-silk.webp',
    body: [
      'A machine-woven synthetic cloth springs back immediately. By contrast, handloom mulberry silk carries quiet structural memory shaped by humidity, yarn twist, and the weight of real metallic zari along its border.',
      'In the LuxeDrape atelier, we steam-set the lower knee fall separately from the shoulder pallu so knife pleats open cleanly with every step without losing their crisp silhouette.',
    ],
  },
  {
    id: 'pleat-architecture',
    issue: 'JOURNAL // 02',
    title: 'Six Yards, Three Architectural Tension Points',
    excerpt:
      'How collar height, waist anchor tension, and pallu length shift a single saree from quiet daytime restraint to evening ceremony.',
    readTime: '5 min read',
    image: '/assets/images/abstract-silk-glass.webp',
    body: [
      'Most saree discomfort comes from locking the waist wrap after pinning the shoulder. Reversing that order lets gravity settle the pleats first.',
      'Whether choosing an austere floating pallu or a wide box-pleated heritage drape, balanced weight distribution allows you to wear a heavy ceremonial Kanjeevaram for eight hours comfortably.',
    ],
  },
];

const EXPERIENCE_PILLARS = [
  {
    code: '01 // BRIDAL CEREMONIES',
    title: 'Long-hour ceremony security without pin strain',
    summary:
      'Micro-steamed patli alignment and concealed vertical anchoring designed for muhurthams, pheras, and family rituals.',
    tag: 'Classic Nivi · Athpourey',
  },
  {
    code: '02 // RECEPTION & EVENING',
    title: 'Fluid open-pallu silhouettes with calibrated movement',
    summary:
      'Calm fitting guidance tailored to satin fall, sheer organza pleats, or belted contemporary drapes under evening light.',
    tag: 'Belted & Architectural Drapes',
  },
  {
    code: '03 // HEIRLOOM & EVERYDAY',
    title: 'Hand-pressed textiles treated with structural care',
    summary:
      'Protective muslin steam prep, transparent fabric specs, and 1-on-1 drape tutorials for first-time or lifelong saree wearers.',
    tag: 'Personal Styling Sessions',
  },
];

const LOOK_HOTSPOTS = [
  { id: 0, label: '01', top: '28%', left: '46%', note: 'Floating shoulder pallu calibrated for open movement.' },
  { id: 1, label: '02', top: '54%', left: '61%', note: 'Burnt copper selvedge weave resting across crisp folds.' },
  { id: 2, label: '03', top: '76%', left: '34%', note: 'Layered silk hem paired with sculptural pleat fall.' },
];

export default function HomePage() {
  const { products, loading, fetchProducts } = useProducts();

  const [heroIndex, setHeroIndex] = useState(0);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState(0);
  const [activeDrapeId, setActiveDrapeId] = useState('nivi');
  const [activeArticle, setActiveArticle] = useState(null);

  const heroMediaRef = useRef(null);

  useEffect(() => {
    fetchProducts({ limit: 8 });
    const unsub = subscribeToCatalogUpdates(() => {
      fetchProducts({ limit: 8 });
    });
    const stopSilk = observeSilkReveals();
    const timer = window.setTimeout(() => setHeroRevealed(true), 80);
    return () => {
      unsub();
      stopSilk();
      window.clearTimeout(timer);
    };
  }, [fetchProducts]);

  const activePlate = HERO_PLATES[heroIndex];
  const activeDrape =
    DRAPE_STYLES.find((style) => style.id === activeDrapeId) || DRAPE_STYLES[0];

  const lookItems = products.slice(0, 3);
  const activeLookProduct = lookItems[activeHotspot] || lookItems[0] || null;
  const remainingShowcase = products.slice(0, 4);

  const handleSelectPlate = (nextIdx) => {
    setHeroIndex(nextIdx);
    triggerTrackingPulse(heroMediaRef.current, 380);
  };

  return (
    <div className="min-h-screen flex flex-col text-[#F3F6FA]">
      <SeoHead
        title="Dress Catalog — Liquid Glass Apparel Archive"
        description="Browse curated Men, Women, and Kids apparel in a Liquid Glass digital catalog."
        path="/"
        image="/assets/images/dc-hero-editorial.jpg"
      />

      <main id="main-content" className="flex-1">
        {/* =================================================================
            1. THE OPENING SCENE (THE ARCHIVE Environment + Clean Typography)
           ================================================================= */}
        <section
          id="hero"
          className="relative overflow-hidden"
        >
          <liquid-glass
            backdrop={activePlate.src}
            dim=".62"
            style={{ display: 'block', position: 'relative' }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-[#080B12] z-[1]"
            />
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-20 lg:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                {/* Left Column: Clean Grotesk Typography on Dark Negative Space */}
                <div className="lg:col-span-6 space-y-6 relative z-10">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      glass=""
                      className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium text-[#F3F6FA]"
                      style={{
                        '--glass-tint': 'rgba(255, 255, 255, 0.04)',
                        '--glass-ior': 1.5,
                        '--glass-frost': 0.08,
                        '--glass-chroma': 0.008,
                      }}
                    >
                      Future Archive // 01
                    </span>
                    <span className="ld-mono text-xs text-[#A9B7FF]">
                      Men · Women · Kids
                    </span>
                  </div>

                  <h1 className="ld-type-display-xl text-[#F3F6FA]">
                    Tailored in <span className="text-[#A9B7FF]">pure</span> form
                  </h1>

                  <p className="text-base sm:text-lg text-[#AAB4C4] max-w-xl leading-relaxed">
                    Explore a spatial apparel archive across tailored menswear, women&apos;s silhouettes, and seasonal kids&apos; editions.
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <Link
                      to="/women"
                      glass=""
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-[#F3F6FA]"
                      style={{
                        '--glass-tint': 'rgba(255, 255, 255, 0.06)',
                        '--glass-depth': 1.3,
                        '--glass-dome': 1.15,
                        '--glass-ior': 1.5,
                        '--glass-frost': 0.06,
                        '--glass-pull': 14,
                        '--glass-chroma': 0.008,
                      }}
                    >
                      <span>Explore Women</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/men"
                      glass=""
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-[#F3F6FA]"
                      style={{
                        '--glass-tint': 'rgba(255, 255, 255, 0.12)',
                        '--glass-ior': 1.5,
                        '--glass-frost': 0.14,
                        '--glass-pull': 12,
                      }}
                    >
                      Explore Men
                    </Link>
                    <Link
                      to="/kids"
                      className="px-3 py-2 text-xs font-medium text-[#AAB4C4] hover:text-[#F3F6FA] transition-colors"
                    >
                      Kids &rarr;
                    </Link>
                  </div>

                  {/* Minimal Slide Index (`01 ———— 03`) */}
                  <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="ld-mono text-xs font-medium text-[#F3F6FA]">
                        {activePlate.code}
                      </span>
                      <span className="w-20 h-px bg-white/25 inline-block" aria-hidden="true" />
                      <span className="ld-mono text-xs text-[#687386]">03</span>
                    </div>

                    <div className="flex items-center gap-1.5" role="group" aria-label="Hero study plates">
                      {HERO_PLATES.map((plate, idx) => (
                        <button
                          key={plate.code}
                          type="button"
                          glass=""
                          onClick={() => handleSelectPlate(idx)}
                          className="min-h-[36px] px-3 rounded-lg ld-mono text-[11px] cursor-pointer text-[#F3F6FA]"
                          style={{
                            '--glass-tint':
                              heroIndex === idx
                                ? 'rgba(255, 255, 255, 0.12)'
                                : 'rgba(255, 255, 255, 0.03)',
                            '--glass-ior': 1.5,
                            '--glass-frost': 0.08,
                          }}
                        >
                          {plate.code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Right Column: Floating Architectural Glass Study Plate */}
                <div className="lg:col-span-6 relative">
                  <div
                    ref={heroMediaRef}
                    className="fa-glass-soft rounded-2xl p-1.5 relative max-w-xl mx-auto"
                  >
                    <CampaignFrame
                      src={activePlate.src}
                      alt={activePlate.alt}
                      variant={heroIndex === 2 ? 'riso' : 'crt'}
                      scanlines={false}
                      chromatic={false}
                      curvature={false}
                      priority
                      aspectClass="aspect-[3/4] sm:aspect-[4/3] rounded-xl overflow-hidden"
                      className="bg-[#080B12]"
                    >
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#05070C]/75 via-transparent to-transparent pointer-events-none"
                      />
                      <div
                        glass=""
                        className="absolute bottom-3.5 left-3.5 right-3.5 rounded-xl px-4 py-3 flex items-end justify-between gap-3 z-10"
                        style={{
                          '--glass-tint': 'rgba(8, 11, 18, 0.35)',
                          '--glass-ior': 1.5,
                          '--glass-frost': 0.18,
                          '--glass-chroma': 0.008,
                        }}
                      >
                        <div>
                          <p className="ld-mono text-[11px] text-[#A9B7FF]">
                            {activePlate.label}
                          </p>
                          <p className="ld-display text-lg text-[#F3F6FA]">
                            {activePlate.caption}
                          </p>
                        </div>
                        <span className="ld-mono text-[11px] px-2.5 py-1 rounded-md bg-[#111B2D]/80 text-[#A9B7FF] border border-white/10">
                          {activePlate.code}
                        </span>
                      </div>
                    </CampaignFrame>
                  </div>

                  <span className="sr-only">{heroRevealed ? 'Hero loaded' : 'Revealing'}</span>
                </div>
              </div>
            </div>
          </liquid-glass>
        </section>

        {/* =================================================================
            2. THE COLLECTIONS (Architectural Solid Cards + Focused Metadata)
           ================================================================= */}
        <section id="collections" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/10">
            <div className="space-y-2 max-w-xl">
              <p className="ld-type-meta text-[#A9B7FF]">Spatial Environments</p>
              <h2 className="ld-type-display-lg text-[#F3F6FA]">
                Archive <span className="text-[#A9B7FF]">Collections</span>
              </h2>
            </div>
            <p className="text-sm text-[#AAB4C4] max-w-md leading-relaxed">
              Each collection inhabits its own architectural space — from The Structure for Men to The Flow for Women and The Playground for Kids.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {COLLECTIONS.map((col) => (
              <Link
                key={col.id}
                to={col.to}
                className={`${col.span} group block`}
              >
                <GlassSurface
                  as="article"
                  material="solid"
                  interactive
                  className="rounded-2xl overflow-hidden h-full flex flex-col justify-between"
                >
                  <div className={`relative overflow-hidden ${col.aspect} bg-[#05070C]`}>
                    <img
                      src={col.image}
                      alt={col.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080B12]/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute top-3.5 left-3.5 z-10">
                      <GlassPill active>{col.index}</GlassPill>
                    </div>
                  </div>
                  <div className="p-6 flex items-end justify-between gap-4">
                    <div className="space-y-1.5">
                      <h3 className="ld-display text-2xl sm:text-3xl text-[#F3F6FA] group-hover:text-[#A9B7FF] transition-colors">
                        {col.title}
                      </h3>
                      <p className="text-sm text-[#AAB4C4] max-w-md">{col.subtitle}</p>
                    </div>
                    <liquid-glass
                      backdrop={col.image}
                      dim=".55"
                      class="rounded-full overflow-hidden shrink-0 transition-transform duration-150 group-hover:scale-105"
                      style={{ display: 'inline-block', width: '40px', height: '40px', minHeight: '40px', maxHeight: '40px' }}
                    >
                      <span
                        glass=""
                        className="w-10 h-10 inline-flex items-center justify-center rounded-full text-[#F3F6FA]"
                        style={{
                          '--glass-tint': 'rgba(255, 255, 255, 0.08)',
                          '--glass-ior': 1.5,
                          '--glass-frost': 0.08,
                          '--glass-pull': 12,
                        }}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </liquid-glass>
                  </div>
                </GlassSurface>
              </Link>
            ))}
          </div>
        </section>

        {/* =================================================================
            3. LIVE CATALOG SPOTLIGHT (Connected to /api/products)
           ================================================================= */}
        <section id="shop-the-look" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 sm:py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2">
              <p className="ld-type-meta text-[#A9B7FF]">Live Archive // Dress Catalog</p>
              <h2 className="ld-type-display-lg text-[#F3F6FA]">
                Featured <span className="text-[#A9B7FF]">Garments</span>
              </h2>
            </div>
            <Link to="/category/all">
              <GlassButton variant="secondary">
                View Full Archive <ArrowUpRight className="w-3.5 h-3.5" />
              </GlassButton>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <GlassSurface material="solid" className="lg:col-span-7 relative rounded-2xl overflow-hidden">
              <img
                src="/assets/images/dc-women-editorial.jpg"
                alt="Dress Catalog showcase"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#05070C]/70 via-transparent to-transparent pointer-events-none" />
              {LOOK_HOTSPOTS.map((pin, idx) => {
                const isSelected = activeHotspot === idx;
                return (
                  <button
                    key={pin.id}
                    type="button"
                    onClick={() => setActiveHotspot(idx)}
                    aria-label={`Select look detail ${pin.label}: ${pin.note}`}
                    aria-pressed={isSelected}
                    style={{ top: pin.top, left: pin.left }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 min-w-[40px] min-h-[40px] rounded-lg ld-mono text-xs font-medium flex items-center justify-center border transition-colors cursor-pointer backdrop-blur-md ${
                      isSelected
                        ? 'bg-[#F3F6FA] text-[#080B12] border-white'
                        : 'bg-[#080B12]/75 text-[#F3F6FA] border-white/25 hover:border-[#A9B7FF]'
                    }`}
                  >
                    {pin.label}
                  </button>
                );
              })}
            </GlassSurface>

            <div className="lg:col-span-5 space-y-5">
              <GlassSurface material="solid" className="rounded-2xl p-6 space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <GlassPill active>Hotspot {LOOK_HOTSPOTS[activeHotspot]?.label}</GlassPill>
                  <span className="ld-mono text-[11px] text-[#A9B7FF]">
                    Live MongoDB Piece
                  </span>
                </div>

                <p className="text-xs text-white/75 italic">
                  {LOOK_HOTSPOTS[activeHotspot]?.note}
                </p>

                {loading ? (
                  <SkeletonCard />
                ) : activeLookProduct ? (
                  <div className="space-y-4">
                    <div className="flex gap-4 items-center">
                      <Link
                        to={`/product/${activeLookProduct._id}`}
                        className="w-24 h-28 rounded-xl overflow-hidden bg-white/10 border border-white/15 shrink-0 flex items-center justify-center"
                      >
                        {activeLookProduct.image_path ? (
                          <img
                            src={activeLookProduct.image_path}
                            alt={activeLookProduct.product_name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <img
                            src="/assets/images/dc-hero-editorial.jpg"
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        )}
                      </Link>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="ld-type-meta text-[#A9B7FF]">
                          {activeLookProduct.category} &middot; {activeLookProduct.sub_category}
                        </p>
                        <h3 className="ld-display text-2xl text-[#F3F6FA] leading-tight">
                          {activeLookProduct.product_name}
                        </h3>
                        <p className="ld-type-price text-lg font-semibold text-[#F3F6FA]">
                          {formatINR(activeLookProduct.price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2.5 pt-1">
                      <Link to={`/product/${activeLookProduct._id}`} className="flex-1">
                        <GlassButton variant="primary" className="w-full">
                          View Piece Details
                        </GlassButton>
                      </Link>
                      <Link to="/women">
                        <GlassButton variant="secondary">Browse Women</GlassButton>
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="py-6 space-y-3 text-sm text-white/75">
                    <p>
                      Live catalog products from MongoDB appear here once published in the Admin Dashboard.
                    </p>
                    <Link to="/women">
                      <GlassButton variant="secondary">Open Catalog View</GlassButton>
                    </Link>
                  </div>
                )}

                <div className="pt-4 border-t border-white/12 flex items-center justify-between gap-3">
                  <span className="text-xs text-white/65">Explore full collection by category</span>
                  <Link
                    to="/category/all"
                    className="ld-mono text-xs font-semibold text-[#A9B7FF] underline hover:text-white"
                  >
                    View All
                  </Link>
                </div>
              </GlassSurface>

              {lookItems.length > 1 ? (
                <div className="grid grid-cols-3 gap-2.5">
                  {lookItems.map((item, idx) => (
                    <GlassSurface
                      key={item._id}
                      as="button"
                      type="button"
                      material={activeHotspot === idx ? 'frosted' : 'smoked'}
                      interactive
                      onClick={() => setActiveHotspot(idx)}
                      className={`p-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        activeHotspot === idx ? 'ring-1 ring-[#A9B7FF]' : ''
                      }`}
                    >
                      <span className="ld-mono text-[10px] block text-[#A9B7FF]">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-medium text-[#F3F6FA] line-clamp-1 block">
                        {item.product_name}
                      </span>
                    </GlassSurface>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {remainingShowcase.length > 0 ? (
            <div className="mt-14 pt-10 border-t border-white/12">
              <div className="flex items-center justify-between mb-6">
                <h3 className="ld-display text-2xl text-[#F3F6FA]">
                  From the Live Archive
                </h3>
                <Link to="/women" className="ld-mono text-xs text-[#A9B7FF] hover:underline">
                  See all pieces &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {remainingShowcase.map((item) => (
                  <GlassSurface
                    key={item._id}
                    material="solid"
                    interactive
                    className="rounded-2xl p-3.5 flex items-center gap-3.5"
                  >
                    <Link
                      to={`/product/${item._id}`}
                      className="w-16 h-20 rounded-xl overflow-hidden bg-white/10 shrink-0 flex items-center justify-center"
                    >
                      {item.image_path ? (
                        <img src={item.image_path} alt={item.product_name} className="w-full h-full object-cover" />
                      ) : (
                        <img src="/assets/images/dc-hero-editorial.jpg" alt="" className="w-full h-full object-cover" />
                      )}
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        to={`/product/${item._id}`}
                        className="text-sm font-medium text-[#F3F6FA] hover:text-[#A9B7FF] line-clamp-1 block"
                      >
                        {item.product_name}
                      </Link>
                      <p className="ld-type-price text-xs font-semibold text-white/80 mt-0.5">
                        {formatINR(item.price)}
                      </p>
                      <Link
                        to={`/product/${item._id}`}
                        className="mt-1.5 inline-block ld-mono text-[10px] tracking-normal text-[#A9B7FF] hover:underline"
                      >
                        View Details &rarr;
                      </Link>
                    </div>
                  </GlassSurface>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        {/* =================================================================
            4. CLOSING SPATIAL CALLOUT
           ================================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 pb-20 sm:pb-24">
          <GlassSurface
            material="frosted"
            className="rounded-3xl p-8 sm:p-14 text-center space-y-6"
          >
            <div className="inline-flex items-center gap-2 ld-mono text-xs tracking-normal text-[#A9B7FF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Dress Catalog Archive</span>
            </div>

            <h2 className="ld-type-display-xl text-[#F3F6FA] max-w-3xl mx-auto">
              Apparel silhouettes for <span className="text-[#A9B7FF]">every occasion</span>
            </h2>

            <p className="text-base text-white/75 max-w-xl mx-auto leading-relaxed">
              Explore live Men, Women, and Kids collections with instant fabric, colour, price, and silhouette filtering.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Link
                to="/women"
                glass=""
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-[#F3F6FA] border border-white/20"
                style={{
                  '--glass-tint': 'rgba(255, 255, 255, 0.08)',
                  '--glass-ior': 1.5,
                  '--glass-frost': 0.08,
                  '--glass-pull': 14,
                }}
              >
                Browse Women <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/men"
                glass=""
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-[#F3F6FA] border border-white/20"
                style={{
                  '--glass-tint': 'rgba(255, 255, 255, 0.04)',
                  '--glass-ior': 1.5,
                  '--glass-frost': 0.1,
                  '--glass-pull': 12,
                }}
              >
                Browse Men
              </Link>
              <Link
                to="/kids"
                glass=""
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-[#F3F6FA] border border-white/20"
                style={{
                  '--glass-tint': 'rgba(255, 255, 255, 0.04)',
                  '--glass-ior': 1.5,
                  '--glass-frost': 0.1,
                  '--glass-pull': 12,
                }}
              >
                Browse Kids
              </Link>
            </div>
          </GlassSurface>
        </section>
      </main>

      <Footer />

      {/* Journal Reader Modal */}
      <SilkModal
        open={Boolean(activeArticle)}
        onClose={() => setActiveArticle(null)}
        eyebrow={activeArticle?.issue}
        title={activeArticle?.title}
        maxWidth="max-w-2xl"
      >
        {activeArticle ? (
          <div className="space-y-4">
            <img
              src={activeArticle.image}
              alt={activeArticle.title}
              className="w-full h-56 object-cover rounded-[8px] border border-[#F3F6FA]/12"
            />
            {activeArticle.body.map((paragraph, i) => (
              <p key={i} className="text-sm sm:text-base text-[#F3F6FA] leading-relaxed">
                {paragraph}
              </p>
            ))}
            <div className="pt-3 flex justify-end">
              <Link
                to="/women/Sarees"
                onClick={() => setActiveArticle(null)}
                className="ld-btn ld-btn--primary text-xs"
              >
                Explore Sarees <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ) : null}
      </SilkModal>
    </div>
  );
}
