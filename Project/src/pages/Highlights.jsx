import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, ChevronDown, ChevronUp, ArrowDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import highlightsData from '../data/highlights.json';
import navData from '../data/navigation.json';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import DemoBadge from '../components/DemoBadge';

export default function Highlights() {
  const { t, lang } = useLanguage();
  const { openSources } = useOutletContext();
  const [selectedCat, setSelectedCat] = useState('all');
  const [expandedIds, setExpandedIds] = useState({});

  const filteredItems =
    selectedCat === 'all'
      ? highlightsData.items
      : highlightsData.items.filter(
          (item) => item.categoryId === selectedCat
        );

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const reelBgImg = getImage('heroTemple');
  const splitBackdropImg = getImage('stoneCorridor');

  return (
    <div className="bg-[#F5F0E5] text-[#382820]">
      {/* STYLE A: Highlights Hero */}
      <Hero
        eyebrow={t(highlightsData.pageMeta.eyebrow)}
        title={t(highlightsData.pageMeta.title)}
        subtitle={t(highlightsData.pageMeta.subtitle)}
        imageKey="sanctumLamps"
        scrollTargetId="highlights-reel"
      />

      {/* STYLE C: Horizontal Visual Reel over Grand Temple Background */}
      <section
        id="highlights-reel"
        className="relative overflow-hidden border-b border-[#B9954B]/50 py-16"
      >
        <div className="absolute inset-0">
          <img
            src={reelBgImg.src}
            alt={t(reelBgImg.alt)}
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
                ? 'வகைப்படுத்தப்பட்ட சிறப்பம்சங்கள்'
                : 'Visual Feature Showcase'
            }
            title={
              lang === 'ta'
                ? 'முக்கிய இடங்களும் பண்பாட்டு அடையாளங்களும்'
                : 'Explore Sanctuary Highlights'
            }
            className="mb-8"
          />

          <div className="mb-8 flex flex-wrap gap-2" role="tablist">
            {highlightsData.categories.map((cat) => {
              const active = selectedCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat.id)}
                  className={`border px-4 py-2 text-xs font-semibold tracking-wider transition-colors cursor-pointer backdrop-blur-md ${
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

          <div className="flex gap-4 overflow-x-auto pb-3 no-scrollbar">
            {filteredItems.map((item, idx) => {
              const img = getImage(item.imageKey);
              return (
                <a
                  key={item.contentId}
                  href={`#${item.contentId}`}
                  className="group relative min-w-[260px] flex-1 overflow-hidden border border-[#B9954B]/70 bg-[#382820] shadow-lg"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={img.src}
                      alt={t(img.alt)}
                      className="h-full w-full object-cover brightness-105 transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/80 via-[#382820]/20 to-transparent" />
                  <div className="absolute right-0 bottom-0 left-0 p-4">
                    <span className="font-mono text-[10px] font-bold text-[#D9C5A3]">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-0.5 font-serif-display text-sm font-semibold text-[#F5F0E5] line-clamp-1">
                      {t(item.title)}
                    </h3>
                    <span className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-wider text-[#D9C5A3]">
                      <span>{lang === 'ta' ? 'கீழே காண்க' : 'Jump to'}</span>
                      <ArrowDown className="h-3 w-3" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating STYLE A (Immersive Full-Bleed) & STYLE B (Editorial Photo Split) */}
      <section className="divide-y divide-[#B9954B]/50">
        {filteredItems.map((item, idx) => {
          const img = getImage(item.imageKey);
          const catObj = highlightsData.categories.find(
            (c) => c.id === item.categoryId
          );
          const isExpanded = !!expandedIds[item.contentId];
          const layoutType = idx % 3;

          // STYLE A: Full-Width Immersive Feature with Transparent Warm Scrim
          if (layoutType === 0) {
            return (
              <motion.article
                id={item.contentId}
                key={item.contentId}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className="relative flex min-h-[520px] items-center overflow-hidden"
              >
                <img
                  src={img.src}
                  alt={t(img.alt)}
                  className="absolute inset-0 h-full w-full object-cover brightness-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#382820]/72 via-[#382820]/30 to-transparent" />
                <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                  <div className="max-w-2xl border-l-2 border-[#B9954B] pl-6 sm:pl-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-mono text-xs font-bold text-[#D9C5A3]">
                        0{idx + 1}
                      </span>
                      <DemoBadge />
                      {catObj && (
                        <span className="border border-[#D9C5A3]/60 bg-[#702B27]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F5F0E5]">
                          {t(catObj.label)}
                        </span>
                      )}
                    </div>
                    <h2 className="mt-4 font-serif-display text-3xl font-bold text-[#F5F0E5] drop-shadow-sm sm:text-5xl">
                      {t(item.title)}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#F5F0E5]/95 drop-shadow-xs sm:text-lg">
                      {t(item.shortDescription)}
                    </p>
                    {isExpanded && (
                      <div className="mt-4 border-l-2 border-[#B9954B] bg-[#F5F0E5]/88 p-4 text-sm leading-relaxed text-[#382820] backdrop-blur-md">
                        {t(item.fullDescription)}
                      </div>
                    )}
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => toggleExpand(item.contentId)}
                        className="inline-flex items-center gap-1.5 border border-[#D9C5A3] bg-[#F5F0E5]/90 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#382820] hover:bg-[#F5F0E5] cursor-pointer"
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
                </div>
              </motion.article>
            );
          }

          // STYLE B: Editorial Photo Split over Subtle Corridor Backdrop
          const reverse = layoutType === 2;
          return (
            <motion.article
              id={item.contentId}
              key={item.contentId}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="relative overflow-hidden py-14 sm:py-16"
            >
              <div className="absolute inset-0">
                <img
                  src={splitBackdropImg.src}
                  alt={t(splitBackdropImg.alt)}
                  className="h-full w-full object-cover brightness-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#382820]/30" />
              </div>

              <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 overflow-hidden border border-[#B9954B]/70 bg-[#F5F0E5]/86 shadow-xl backdrop-blur-md lg:grid-cols-12">
                <div
                  className={`relative min-h-[340px] overflow-hidden lg:col-span-7 ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <img
                    src={img.src}
                    alt={t(img.alt)}
                    className="h-full w-full object-cover brightness-105 transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/50 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 border border-[#D9C5A3]/60 bg-[#382820]/65 px-2.5 py-1 text-[10px] text-[#F5F0E5]">
                    {t(navData.ui.prototypeImageNote)}
                  </span>
                </div>

                <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-bold text-[#702B27]">
                      0{idx + 1}
                    </span>
                    <DemoBadge />
                    {catObj && (
                      <span className="border border-[#B9954B]/55 bg-[#D9C5A3]/45 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#702B27]">
                        {t(catObj.label)}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-4 font-serif-display text-2xl font-bold text-[#382820] sm:text-3xl">
                    {t(item.title)}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-[#382820]/90">
                    {t(item.shortDescription)}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 border-l-2 border-[#B9954B] bg-[#D9C5A3]/35 p-4 text-sm leading-relaxed text-[#382820]">
                      {t(item.fullDescription)}
                    </div>
                  )}

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#B9954B]/40 pt-4">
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
              </div>
            </motion.article>
          );
        })}
      </section>
    </div>
  );
}
