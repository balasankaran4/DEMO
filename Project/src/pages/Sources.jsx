import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  FileText,
  BookOpen,
  ExternalLink,
  Filter,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import sourcesData from '../data/sources.json';
import navData from '../data/navigation.json';
import Hero from '../components/Hero';
import DemoBadge from '../components/DemoBadge';

export default function Sources() {
  const { t, lang } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [expandedRowIds, setExpandedRowIds] = useState({});
  const [inspectedSource, setInspectedSource] = useState(null);

  const highlightedId = searchParams.get('id') || '';

  useEffect(() => {
    if (highlightedId) {
      const match = sourcesData.sources.find(
        (s) => s.sourceId === highlightedId
      );
      if (match) {
        setInspectedSource(match);
      }
    }
  }, [highlightedId]);

  const filteredSources = sourcesData.sources.filter((src) => {
    const matchesCategory =
      selectedCategory === 'all' || src.categoryId === selectedCategory;

    if (!matchesCategory) return false;
    if (!query.trim()) return true;

    const q = query.toLowerCase();
    const searchable = [
      src.sourceId,
      src.title.en,
      src.title.ta,
      src.author.en,
      src.author.ta,
      src.publisher.en,
      src.publisher.ta,
      src.relatedTopic.en,
      src.relatedTopic.ta,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(q);
  });

  const handleCloseModal = () => {
    setInspectedSource(null);
    if (highlightedId) {
      setSearchParams({});
    }
  };

  const toggleRow = (id) => {
    setExpandedRowIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const featuredSource = filteredSources[0];
  const ledgerSources = filteredSources.slice(1);
  const catalogBgImg = getImage('palmManuscript');
  const modalBgImg = getImage('archivalLibrary');

  return (
    <div className="bg-[#F5F0E5] text-[#382820]">
      {/* STYLE A: Archival Library Hero */}
      <Hero
        eyebrow={
          lang === 'ta'
            ? 'பகுதி 7 — ஆவண ஆதாரப் பதிவேடு'
            : 'Page VII — Archival Library Registry'
        }
        title={t(sourcesData.pageMeta.title)}
        subtitle={t(sourcesData.pageMeta.subtitle)}
        imageKey="archivalLibrary"
        scrollTargetId="archival-catalog"
      />

      {/* STYLE C: Search, 9 Categories, Spotlight & Ledger over Visible Manuscript Texture */}
      <section
        id="archival-catalog"
        className="relative overflow-hidden border-t border-[#B9954B]/50 py-16 sm:py-20"
      >
        <div className="absolute inset-0">
          <img
            src={catalogBgImg.src}
            alt={t(catalogBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Translucent Warm Search & 9-Category Filter Panel */}
          <div className="border border-[#B9954B]/70 bg-[#F5F0E5]/88 p-6 shadow-xl backdrop-blur-md">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-center">
              <div className="relative md:col-span-8">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#702B27]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(sourcesData.pageMeta.searchPlaceholder)}
                  aria-label={t(sourcesData.pageMeta.searchPlaceholder)}
                  className="w-full border border-[#B9954B]/60 bg-[#F5F0E5]/95 py-3 pr-4 pl-10 text-sm text-[#382820] placeholder:text-[#382820]/60 focus:border-[#702B27]"
                />
              </div>

              <div className="flex items-center justify-between gap-3 md:col-span-4 md:justify-end">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#382820]">
                  <Filter className="h-3.5 w-3.5 text-[#702B27]" />
                  {lang === 'ta'
                    ? `${filteredSources.length} / ${sourcesData.sources.length} பதிவுகள்`
                    : `${filteredSources.length} of ${sourcesData.sources.length} records`}
                </span>
                {(query || selectedCategory !== 'all') && (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setSelectedCategory('all');
                    }}
                    className="border border-[#702B27] bg-[#D9C5A3]/45 px-3 py-1.5 text-xs font-semibold text-[#702B27] hover:bg-[#702B27] hover:text-[#F5F0E5] cursor-pointer"
                  >
                    {lang === 'ta' ? 'மீட்டமை' : 'Reset'}
                  </button>
                )}
              </div>
            </div>

            {/* 9 Categories */}
            <div className="mt-5 flex flex-wrap gap-2 border-t border-[#B9954B]/40 pt-4">
              <button
                type="button"
                onClick={() => setSelectedCategory('all')}
                className={`border px-3 py-1.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === 'all'
                    ? 'border-[#B9954B] bg-[#702B27] text-[#F5F0E5]'
                    : 'border-[#B9954B]/50 bg-[#D9C5A3]/35 text-[#382820] hover:border-[#702B27]'
                }`}
              >
                {t(sourcesData.pageMeta.allCategories)}
              </button>

              {sourcesData.categories.map((cat) => {
                const active = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`border px-3 py-1.5 text-xs font-semibold tracking-wider transition-colors cursor-pointer ${
                      active
                        ? 'border-[#B9954B] bg-[#702B27] text-[#F5F0E5]'
                        : 'border-[#B9954B]/50 bg-[#D9C5A3]/35 text-[#382820] hover:border-[#702B27]'
                    }`}
                  >
                    {t(cat.label)}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSources.length > 0 ? (
            <div className="mt-10 space-y-10">
              {/* Featured Archival Dossier Spotlight */}
              {featuredSource && (
                <article
                  id={featuredSource.sourceId}
                  className={`grid grid-cols-1 border border-[#B9954B]/75 bg-[#F5F0E5]/88 shadow-xl backdrop-blur-md lg:grid-cols-12 ${
                    highlightedId === featuredSource.sourceId
                      ? 'ring-2 ring-[#B9954B]'
                      : ''
                  }`}
                >
                  <div className="flex flex-col justify-between border-b border-[#B9954B]/45 bg-[#D9C5A3]/45 p-6 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
                    <div>
                      <span className="inline-block border border-[#B9954B] bg-[#702B27] px-3 py-1 font-mono text-xs font-bold tracking-widest text-[#F5F0E5]">
                        {featuredSource.sourceId}
                      </span>
                      <div className="mt-3">
                        <DemoBadge variant="source" />
                      </div>
                      <h2 className="mt-4 font-serif-display text-2xl font-bold text-[#382820]">
                        {t(featuredSource.title)}
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#382820]/90">
                        {t(featuredSource.summary)}
                      </p>
                    </div>
                    <div className="mt-6">
                      <button
                        type="button"
                        onClick={() => setInspectedSource(featuredSource)}
                        className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                        <span>
                          {lang === 'ta'
                            ? 'ஆவண முன்னோட்டத்தைக் காண்க'
                            : 'Open Document Preview'}
                        </span>
                      </button>
                    </div>
                  </div>

                  <div className="p-6 sm:p-8 lg:col-span-7">
                    <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#702B27]">
                      {lang === 'ta'
                        ? 'நூலியல் விவரங்கள்'
                        : 'Archival Bibliographic Metadata'}
                    </p>
                    <dl className="mt-5 grid grid-cols-1 gap-5 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-[#702B27]">
                          {lang === 'ta' ? 'ஆசிரியர்' : 'Author'}
                        </dt>
                        <dd className="mt-1 text-[#382820]">
                          {t(featuredSource.author)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-[#702B27]">
                          {lang === 'ta' ? 'வெளியீட்டு ஆண்டு' : 'Year'}
                        </dt>
                        <dd className="mt-1 text-[#382820]">
                          {t(featuredSource.year)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-[#702B27]">
                          {lang === 'ta'
                            ? 'வெளியீடு / இதழ்'
                            : 'Publisher / Journal'}
                        </dt>
                        <dd className="mt-1 text-[#382820]">
                          {t(featuredSource.publisher)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-[#702B27]">
                          {lang === 'ta' ? 'பக்கக் குறிப்பு' : 'Page References'}
                        </dt>
                        <dd className="mt-1 text-[#382820]">
                          {t(featuredSource.pageReferences)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-[#702B27]">
                          {lang === 'ta' ? 'மொழி' : 'Language'}
                        </dt>
                        <dd className="mt-1 text-[#382820]">
                          {t(featuredSource.language)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[11px] font-bold uppercase tracking-wider text-[#702B27]">
                          {lang === 'ta'
                            ? 'தொடர்புடைய பொருள்'
                            : 'Related Topic'}
                        </dt>
                        <dd className="mt-1 text-[#382820]">
                          {t(featuredSource.relatedTopic)}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              )}

              {/* Translucent Archival Ledger Rows */}
              {ledgerSources.length > 0 && (
                <div className="divide-y divide-[#B9954B]/45 border border-[#B9954B]/70 bg-[#F5F0E5]/86 shadow-xl backdrop-blur-md">
                  {ledgerSources.map((src) => {
                    const catObj = sourcesData.categories.find(
                      (c) => c.id === src.categoryId
                    );
                    const isExpanded = !!expandedRowIds[src.sourceId];
                    const isHighlighted = highlightedId === src.sourceId;

                    return (
                      <article
                        key={src.sourceId}
                        id={src.sourceId}
                        className={`p-5 sm:p-6 transition-colors ${
                          isHighlighted ? 'bg-[#D9C5A3]/60' : ''
                        }`}
                      >
                        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
                          <div className="space-y-2 lg:max-w-3xl">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="inline-flex items-center gap-1.5 border border-[#B9954B] bg-[#702B27] px-2.5 py-0.5 font-mono text-xs font-bold text-[#F5F0E5]">
                                <FileText className="h-3 w-3 text-[#D9C5A3]" />
                                {src.sourceId}
                              </span>
                              {catObj && (
                                <span className="border border-[#B9954B]/50 bg-[#D9C5A3]/40 px-2.5 py-0.5 text-[11px] font-medium text-[#702B27]">
                                  {t(catObj.label)}
                                </span>
                              )}
                              <DemoBadge variant="source" />
                            </div>

                            <h3 className="font-serif-display text-xl font-semibold text-[#382820]">
                              {t(src.title)}
                            </h3>

                            <p className="text-xs text-[#382820]/80">
                              {t(src.author)} • {t(src.year)} • {t(src.publisher)}{' '}
                              • {t(src.pageReferences)}
                            </p>
                          </div>

                          <div className="flex shrink-0 flex-wrap items-center gap-3">
                            <button
                              type="button"
                              onClick={() => toggleRow(src.sourceId)}
                              className="inline-flex items-center gap-1.5 border border-[#B9954B]/60 bg-[#D9C5A3]/35 px-3.5 py-2 text-xs font-semibold text-[#702B27] hover:border-[#702B27] cursor-pointer"
                            >
                              <span>
                                {isExpanded
                                  ? t(navData.ui.readLess)
                                  : t(navData.ui.readMore)}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="h-3.5 w-3.5" />
                              ) : (
                                <ChevronDown className="h-3.5 w-3.5" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setInspectedSource(src)}
                              className="inline-flex items-center gap-1.5 border border-[#B9954B] bg-[#702B27] px-4 py-2 text-xs font-semibold text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                            >
                              <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                              <span>
                                {lang === 'ta'
                                  ? 'ஆவண விவரம்'
                                  : 'Inspect Record'}
                              </span>
                            </button>
                          </div>
                        </div>

                        {isExpanded && (
                          <div className="mt-4 border-l-2 border-[#B9954B] bg-[#D9C5A3]/35 p-4 text-sm leading-relaxed text-[#382820]">
                            <p>{t(src.summary)}</p>
                            <p className="mt-2 text-xs font-semibold text-[#702B27]">
                              {lang === 'ta'
                                ? `தொடர்புடைய பொருள்: ${t(src.relatedTopic)} • மொழி: ${t(src.language)}`
                                : `Topic: ${t(src.relatedTopic)} • Language: ${t(src.language)}`}
                            </p>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="mt-10 border border-[#B9954B]/60 bg-[#F5F0E5]/88 p-10 text-center backdrop-blur-md">
              <p className="text-base font-medium text-[#382820]">
                {lang === 'ta'
                  ? 'உங்கள் தேடலுக்குப் பொருந்தும் ஆதாரங்கள் எதுவும் கிடைக்கவில்லை.'
                  : 'No sample source records match your current search or category filter.'}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Source Detail & Document Preview Placeholder Modal */}
      <AnimatePresence>
        {inspectedSource && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={t(inspectedSource.title)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseModal}
              className="fixed inset-0 bg-[#382820]/75 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="relative z-10 max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#B9954B] bg-[#382820] text-[#382820] shadow-2xl"
            >
              {/* Subtle archival texture behind translucent modal body */}
              <div className="pointer-events-none absolute inset-0">
                <img
                  src={modalBgImg.src}
                  alt={t(modalBgImg.alt)}
                  className="h-full w-full object-cover opacity-35"
                />
                <div className="absolute inset-0 bg-[#F5F0E5]/80" />
              </div>

              <div className="relative z-10 flex items-start justify-between gap-4 border-b border-[#B9954B]/60 bg-[#702B27]/95 px-6 py-5 text-[#F5F0E5] backdrop-blur-sm">
                <div>
                  <span className="inline-flex items-center gap-1.5 border border-[#D9C5A3]/50 bg-[#382820]/45 px-2.5 py-0.5 font-mono text-xs font-bold text-[#F5F0E5]">
                    <FileText className="h-3.5 w-3.5 text-[#D9C5A3]" />
                    {inspectedSource.sourceId}
                  </span>
                  <h3 className="mt-2 font-serif-display text-xl font-semibold text-[#F5F0E5]">
                    {t(inspectedSource.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  aria-label={t(navData.ui.close)}
                  className="border border-[#D9C5A3]/60 p-1.5 text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative z-10 space-y-5 p-6">
                <DemoBadge variant="source" />

                <p className="text-sm leading-relaxed text-[#382820]">
                  {t(inspectedSource.summary)}
                </p>

                <dl className="grid grid-cols-1 gap-3 border border-[#B9954B]/55 bg-[#F5F0E5]/85 p-4 text-xs backdrop-blur-xs sm:grid-cols-2">
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'ஆசிரியர்' : 'Author'}
                    </dt>
                    <dd className="mt-1 text-[#382820]">
                      {t(inspectedSource.author)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'வெளியீட்டு ஆண்டு' : 'Publication Year'}
                    </dt>
                    <dd className="mt-1 text-[#382820]">
                      {t(inspectedSource.year)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'வெளியீட்டாளர் / இதழ்' : 'Publisher / Journal'}
                    </dt>
                    <dd className="mt-1 text-[#382820]">
                      {t(inspectedSource.publisher)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'பக்கக் குறிப்பு' : 'Page References'}
                    </dt>
                    <dd className="mt-1 text-[#382820]">
                      {t(inspectedSource.pageReferences)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'மொழி' : 'Language'}
                    </dt>
                    <dd className="mt-1 text-[#382820]">
                      {t(inspectedSource.language)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'தொடர்புடைய தலைப்பு' : 'Related Topic'}
                    </dt>
                    <dd className="mt-1 text-[#382820]">
                      {t(inspectedSource.relatedTopic)}
                    </dd>
                  </div>
                </dl>

                {/* Document Preview Placeholder */}
                <div className="border-2 border-dashed border-[#B9954B] bg-[#D9C5A3]/45 p-6 text-center backdrop-blur-xs">
                  <BookOpen className="mx-auto h-8 w-8 text-[#702B27]" />
                  <h4 className="mt-3 font-serif-display text-base font-semibold text-[#382820]">
                    {t(sourcesData.pageMeta.previewTitle)}
                  </h4>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#382820]/85">
                    {t(sourcesData.pageMeta.previewNotice)}
                  </p>
                  <p className="mt-3 inline-flex items-center gap-1.5 border border-[#B9954B]/60 bg-[#F5F0E5]/90 px-3 py-1.5 font-mono text-[11px] text-[#702B27]">
                    <ExternalLink className="h-3 w-3" />
                    <span>{inspectedSource.documentUrl}</span>
                  </p>
                </div>
              </div>

              <div className="relative z-10 flex justify-end border-t border-[#B9954B]/55 bg-[#D9C5A3]/75 px-6 py-4 backdrop-blur-sm">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="border border-[#B9954B] bg-[#702B27] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                >
                  {t(navData.ui.close)}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
