import { lazy, Suspense, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Crosshair, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import architectureData from '../data/architecture.json';
import navData from '../data/navigation.json';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import DemoBadge from '../components/DemoBadge';
import ImageGallery from '../components/ImageGallery';

const TempleModel = lazy(() => import('../components/TempleModel'));

const HOTSPOT_POSITIONS = [
  { x: '48%', y: '18%', archId: 'ARCH-DEMO-001' },
  { x: '26%', y: '48%', archId: 'ARCH-DEMO-002' },
  { x: '68%', y: '42%', archId: 'ARCH-DEMO-003' },
  { x: '42%', y: '78%', archId: 'ARCH-DEMO-004' },
  { x: '78%', y: '72%', archId: 'ARCH-DEMO-006' },
];

export default function Architecture() {
  const { t, lang } = useLanguage();
  const { openSources } = useOutletContext();
  const [selectedCat, setSelectedCat] = useState('all');
  const [activeHotspotId, setActiveHotspotId] = useState('ARCH-DEMO-002');
  const [expandedIds, setExpandedIds] = useState({});

  const filteredItems =
    selectedCat === 'all'
      ? architectureData.items
      : architectureData.items.filter(
          (item) => item.categoryId === selectedCat
        );

  const activeHotspotItem =
    architectureData.items.find((i) => i.contentId === activeHotspotId) ||
    architectureData.items[0];

  const hotspotPlateImg = getImage('heroTemple');
  const activeFeatureImg = getImage(activeHotspotItem.imageKey);
  const hotspotBgImg = getImage('pillarDetail');
  const monographBgImg = getImage('mandapamPillars');
  const galleryBgImg = getImage('sculptureHeritage');

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="bg-[#F5F0E5] text-[#382820]">
      {/* STYLE A: Architecture Hero */}
      <Hero
        eyebrow={t(architectureData.pageMeta.eyebrow)}
        title={t(architectureData.pageMeta.title)}
        subtitle={t(architectureData.pageMeta.subtitle)}
        imageKey="gopuramTwilight"
        scrollTargetId="hotspot-explorer"
      />

      <section className="border-b border-[#B9954B]/50 bg-[#F5F0E5] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow={lang === 'ta' ? 'கருத்தியல் 3D காட்சி' : 'Spatial Study'}
            title={lang === 'ta' ? 'கோயில் அமைப்பைச் சுற்றிப் பாருங்கள்' : 'Explore a Conceptual Temple Model'}
            subtitle={lang === 'ta'
              ? 'இது இடவியல் ஆய்வுக்கான விளக்க மாதிரி மட்டுமே; சரிபார்க்கப்பட்ட அளவீடுகள் அல்லது ஆவணப்படுத்தப்பட்ட கட்டிட மறுகட்டமைப்பு அல்ல.'
              : 'An illustrative spatial study for orientation only—not a measured survey or a verified reconstruction of the temple.'}
            className="mb-8"
          />
          <Suspense
            fallback={
              <div className="flex min-h-[340px] items-center justify-center border border-[#B9954B]/60 bg-[#D9C5A3]/30 text-sm text-[#382820]">
                {lang === 'ta' ? '3D காட்சி ஏற்றப்படுகிறது…' : 'Loading the 3D study…'}
              </div>
            }
          >
            <TempleModel />
          </Suspense>
        </div>
      </section>

      {/* STYLE C: Interactive Architectural Hotspot Explorer over Pillar Craft Backdrop */}
      <section
        id="hotspot-explorer"
        className="relative overflow-hidden border-b border-[#B9954B]/50 py-20"
      >
        <div className="absolute inset-0">
          <img
            src={hotspotBgImg.src}
            alt={t(hotspotBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/34" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow={
              lang === 'ta'
                ? 'ஊடாடும் கட்டிடக்கலை ஆய்வு'
                : 'Interactive Hotspot Plate'
            }
            title={
              lang === 'ta'
                ? 'கட்டிட அமைப்பின் பகுதிகளைத் தேர்ந்தெடுத்து ஆராய்க'
                : 'Inspect Architectural Zones & Close-Up Details'
            }
            subtitle={
              lang === 'ta'
                ? 'படத்தின் மீதுள்ள பொன் நிறக் குறியீடுகளைத் தேர்ந்தெடுத்து, தூண்கள், சிற்பங்கள், கோபுரம் மற்றும் கல்வெட்டு விவரங்களைக் காண்க.'
                : 'Select any interactive marker on the architectural plate to reveal close-up imagery, structural notes, and supporting source references.'
            }
            className="mb-10"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="relative overflow-hidden border border-[#B9954B]/70 bg-[#382820] shadow-xl lg:col-span-7">
              <div className="relative aspect-[4/3] sm:aspect-[16/11]">
                <img
                  src={hotspotPlateImg.src}
                  alt={t(hotspotPlateImg.alt)}
                  className="h-full w-full object-cover brightness-105"
                />
                <div className="absolute inset-0 bg-[#382820]/15" />

                {HOTSPOT_POSITIONS.map((spot, idx) => {
                  const item = architectureData.items.find(
                    (i) => i.contentId === spot.archId
                  );
                  if (!item) return null;
                  const isActive = activeHotspotId === spot.archId;
                  return (
                    <button
                      key={spot.archId}
                      type="button"
                      onClick={() => setActiveHotspotId(spot.archId)}
                      style={{ left: spot.x, top: spot.y }}
                      aria-label={t(item.title)}
                      className={`group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 border px-2.5 py-1.5 text-xs font-bold transition-all cursor-pointer shadow-lg ${
                        isActive
                          ? 'z-20 border-[#F5F0E5] bg-[#702B27] text-[#F5F0E5] scale-110'
                          : 'z-10 border-[#B9954B] bg-[#F5F0E5]/92 text-[#382820] hover:bg-[#702B27] hover:text-[#F5F0E5]'
                      }`}
                    >
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#B9954B] opacity-75" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#B9954B]" />
                      </span>
                      <span className="font-mono">0{idx + 1}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#B9954B]/50 bg-[#F5F0E5]/90 px-4 py-3 text-[11px] text-[#382820] backdrop-blur-sm">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Crosshair className="h-3.5 w-3.5 text-[#702B27]" />
                  {lang === 'ta'
                    ? 'மாதிரி கட்டிடக்கலை வரைபடம் — எண்களைச் சொடுக்கவும்'
                    : 'Click numbered pins to inspect architectural elements'}
                </span>
                <span>{t(navData.ui.prototypeImageNote)}</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeHotspotItem.contentId}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex h-full flex-col justify-between border border-[#B9954B]/70 bg-[#F5F0E5]/88 shadow-xl backdrop-blur-md"
                >
                  <div>
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <img
                        src={activeFeatureImg.src}
                        alt={t(activeFeatureImg.alt)}
                        className="h-full w-full object-cover brightness-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/55 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 left-3 text-[10px] uppercase tracking-wider text-[#F5F0E5]">
                        {t(navData.ui.prototypeImageNote)}
                      </span>
                    </div>

                    <div className="p-6">
                      <DemoBadge />
                      <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#382820]">
                        {t(activeHotspotItem.title)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#382820]/90">
                        {t(activeHotspotItem.description)}
                      </p>
                      <div className="mt-4 border-l-2 border-[#B9954B] bg-[#D9C5A3]/40 p-3.5 text-xs leading-relaxed text-[#382820]">
                        {t(activeHotspotItem.historicalInfo)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between border-t border-[#B9954B]/40 px-6 py-4">
                    <span className="font-mono text-xs text-[#382820]/75">
                      {activeHotspotItem.contentId}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openSources(
                          activeHotspotItem.sourceIds || [],
                          t(activeHotspotItem.title)
                        )
                      }
                      className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                      <span>{t(navData.ui.viewSources)}</span>
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* STYLE B: Photo-Text Monograph over Mandapam Stone Backdrop */}
      <section className="relative overflow-hidden border-b border-[#B9954B]/50 py-20">
        <div className="absolute inset-0">
          <img
            src={monographBgImg.src}
            alt={t(monographBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/32" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow={
              lang === 'ta'
                ? 'கட்டிடக்கலைப் பிரிவுகள்'
                : 'Architectural Study'
            }
            title={
              lang === 'ta'
                ? 'சிற்பங்கள், மண்டபங்கள் & கோபுரங்கள்'
                : 'Photo-Text Architectural Monograph'
            }
            className="mb-8"
          />

          <div className="mb-12 flex flex-wrap gap-2" role="tablist">
            {architectureData.categories.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`border px-3.5 py-2 text-xs font-semibold tracking-wider transition-colors cursor-pointer backdrop-blur-md ${
                    active
                      ? 'border-[#B9954B] bg-[#702B27] text-[#F5F0E5]'
                      : 'border-[#B9954B]/55 bg-[#F5F0E5]/85 text-[#382820] hover:bg-[#F5F0E5]'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          {filteredItems.length > 0 ? (
            <div className="space-y-10">
              {filteredItems.map((item, idx) => {
                const img = getImage(item.imageKey);
                const catObj = architectureData.categories.find(
                  (c) => c.id === item.categoryId
                );
                const reverse = idx % 2 === 1;
                const isExpanded = !!expandedIds[item.contentId];

                return (
                  <article
                    key={item.contentId}
                    className="grid grid-cols-1 overflow-hidden border border-[#B9954B]/65 bg-[#F5F0E5]/86 shadow-xl backdrop-blur-md lg:grid-cols-12"
                  >
                    <div
                      className={`relative min-h-[300px] overflow-hidden lg:col-span-6 ${
                        reverse ? 'lg:order-2' : ''
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={t(img.alt)}
                        className="h-full w-full object-cover brightness-105 transition-transform duration-700 hover:scale-105"
                        loading="lazy"
                      />
                      <span className="absolute bottom-3 left-3 border border-[#D9C5A3]/60 bg-[#382820]/65 px-2.5 py-1 text-[10px] text-[#F5F0E5] backdrop-blur-xs">
                        {t(navData.ui.prototypeImageNote)}
                      </span>
                    </div>

                    <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <DemoBadge />
                        {catObj && (
                          <span className="border border-[#B9954B]/50 bg-[#D9C5A3]/45 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#702B27]">
                            {t(catObj.label)}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-serif-display text-2xl font-bold text-[#382820] sm:text-3xl">
                        {t(item.title)}
                      </h3>

                      <p className="mt-3 text-base leading-relaxed text-[#382820]/90">
                        {t(item.shortDescription)}
                      </p>

                      {isExpanded && (
                        <div className="mt-4 space-y-3 border-l-2 border-[#B9954B] bg-[#D9C5A3]/35 p-4 text-sm leading-relaxed text-[#382820]">
                          <p>{t(item.description)}</p>
                          <p className="text-xs font-semibold text-[#702B27]">
                            {t(item.historicalInfo)}
                          </p>
                        </div>
                      )}

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#B9954B]/40 pt-4">
                        <button
                          type="button"
                          onClick={() => toggleExpand(item.contentId)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#702B27] hover:text-[#382820] cursor-pointer"
                        >
                          <span>
                            {isExpanded
                              ? t(navData.ui.readLess)
                              : t(navData.ui.readMore)}
                          </span>
                          {isExpanded ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            openSources(item.sourceIds || [], t(item.title))
                          }
                          className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                          <span>{t(navData.ui.viewSources)}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="border border-[#B9954B]/60 bg-[#F5F0E5]/90 p-10 text-center text-sm text-[#382820] backdrop-blur-md">
              {lang === 'ta'
                ? 'இந்தப் பிரிவிற்குத் தற்போது மாதிரிப் பதிவுகள் இல்லை; அனைத்தையும் காண "அனைத்தும்" என்பதைத் தேர்ந்தெடுக்கவும்.'
                : 'No sample items currently assigned to this category filter. Select "All Elements" to inspect all architectural records.'}
            </div>
          )}
        </div>
      </section>

      {/* STYLE A: Full-Width Lightbox Gallery over Sculpture Heritage Backdrop */}
      <section className="relative overflow-hidden py-20">
        <div className="absolute inset-0">
          <img
            src={galleryBgImg.src}
            alt={t(galleryBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/35" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-10">
          <SectionTitle
            light
            eyebrow={
              lang === 'ta'
                ? 'காட்சி ஆய்வுப் பெட்டி'
                : 'Full-Width Visual Gallery'
            }
            title={
              lang === 'ta'
                ? 'விரிவான கட்டிடக்கலை ஒளிப்பெட்டி'
                : 'Inspect Architectural Plates in Lightbox'
            }
            subtitle={
              lang === 'ta'
                ? 'படம், விளக்கம், வரலாற்றுக் குறிப்பு மற்றும் ஆதாரங்களைக் காண எந்தவொரு படத்தையும் சொடுக்கவும்.'
                : 'Click any architectural visual below to open full-bleed inspection with provisional notes and supporting references.'
            }
          />
        </div>
        <div className="relative z-10">
          <ImageGallery
            items={architectureData.items}
            onViewSources={openSources}
          />
        </div>
      </section>
    </div>
  );
}
