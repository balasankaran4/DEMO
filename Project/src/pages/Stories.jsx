import { useState, useEffect } from 'react';
import { useSearchParams, useOutletContext } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Quote,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import storiesData from '../data/stories.json';
import navData from '../data/navigation.json';
import Hero from '../components/Hero';
import DemoBadge from '../components/DemoBadge';

export default function Stories() {
  const { t, lang } = useLanguage();
  const { openSources } = useOutletContext();
  const [searchParams, setSearchParams] = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState('all');
  const initialStoryId =
    searchParams.get('story') || storiesData.stories[0]?.contentId;
  const [activeStoryId, setActiveStoryId] = useState(initialStoryId);

  useEffect(() => {
    const paramId = searchParams.get('story');
    if (paramId && storiesData.stories.some((s) => s.contentId === paramId)) {
      setActiveStoryId(paramId);
    }
  }, [searchParams]);

  const filteredStories =
    selectedCategory === 'all'
      ? storiesData.stories
      : storiesData.stories.filter((s) => s.categoryId === selectedCategory);

  const activeIndex = storiesData.stories.findIndex(
    (s) => s.contentId === activeStoryId
  );
  const activeStory =
    storiesData.stories[activeIndex >= 0 ? activeIndex : 0];

  const prevStory =
    storiesData.stories[
      (activeIndex - 1 + storiesData.stories.length) %
        storiesData.stories.length
    ];
  const nextStory =
    storiesData.stories[(activeIndex + 1) % storiesData.stories.length];

  const relatedStories = storiesData.stories.filter((s) =>
    activeStory.relatedStoryIds?.includes(s.contentId)
  );

  const selectStory = (id) => {
    setActiveStoryId(id);
    setSearchParams({ story: id });
    const readerEl = document.getElementById('story-reader');
    if (readerEl) {
      readerEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activeImg = getImage(activeStory.imageKey);
  const leadFiltered = filteredStories[0];
  const restFiltered = filteredStories.slice(1);
  const indexBgImg = getImage('sanctumLamps');
  const readerBgImg = getImage('palmManuscript');

  return (
    <div className="bg-[#F5F0E5] text-[#382820]">
      {/* STYLE A: Story Hero */}
      <Hero
        eyebrow={t(storiesData.pageMeta.eyebrow)}
        title={t(storiesData.pageMeta.title)}
        subtitle={t(storiesData.pageMeta.subtitle)}
        imageKey="palmManuscript"
        scrollTargetId="story-index"
      />

      {/* Epistemic Clarity Strip */}
      <section className="border-y border-[#B9954B]/60 bg-[#702B27] py-6 text-[#F5F0E5]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D9C5A3]" />
            <div>
              <h2 className="font-serif-display text-base font-semibold text-[#F5F0E5]">
                {t(storiesData.pageMeta.evidenceDistinctionTitle)}
              </h2>
              <p className="mt-0.5 text-sm text-[#D9C5A3]">
                {t(storiesData.pageMeta.evidenceDistinctionBody)}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2 text-[10px] font-bold uppercase tracking-wider">
            <span className="border border-[#D9C5A3]/60 bg-[#382820]/60 px-3 py-1 text-[#F5F0E5]">
              {lang === 'ta'
                ? 'மரபு / இலக்கியக் கதை'
                : 'Traditional / Literary'}
            </span>
            <span className="border border-[#D9C5A3] bg-[#F5F0E5] px-3 py-1 text-[#382820]">
              {lang === 'ta' ? 'ஆவண வரலாற்றுப் பதிவு' : 'Documented History'}
            </span>
          </div>
        </div>
      </section>

      {/* STYLE C: Magazine Story Index over Full-Width Sanctuary Lamps Photography */}
      <section
        id="story-index"
        className="relative overflow-hidden border-b border-[#B9954B]/50 py-16 sm:py-20"
      >
        <div className="absolute inset-0">
          <img
            src={indexBgImg.src}
            alt={t(indexBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Category Filter Ribbon */}
          <div className="mb-10 flex flex-wrap gap-2" role="tablist">
            {storiesData.categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`border px-4 py-2 text-xs font-semibold tracking-wider transition-colors cursor-pointer backdrop-blur-md ${
                    active
                      ? 'border-[#B9954B] bg-[#702B27] text-[#F5F0E5] shadow-md'
                      : 'border-[#B9954B]/60 bg-[#F5F0E5]/85 text-[#382820] hover:bg-[#F5F0E5]'
                  }`}
                >
                  {t(cat.label)}
                </button>
              );
            })}
          </div>

          {/* STYLE A: Lead Full-Bleed Editorial Feature */}
          {leadFiltered && (
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className={`group relative mb-10 flex min-h-[430px] flex-col justify-end overflow-hidden border shadow-xl transition-all ${
                leadFiltered.contentId === activeStory.contentId
                  ? 'border-[#B9954B] ring-2 ring-[#B9954B]'
                  : 'border-[#B9954B]/60 hover:border-[#B9954B]'
              }`}
            >
              <img
                src={getImage(leadFiltered.imageKey).src}
                alt={t(getImage(leadFiltered.imageKey).alt)}
                className="absolute inset-0 h-full w-full object-cover brightness-105 transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/82 via-[#382820]/30 to-transparent" />
              <div className="relative z-10 max-w-3xl p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-2.5">
                  <DemoBadge />
                  <span
                    className={`px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
                      leadFiltered.classification === 'documented'
                        ? 'bg-[#382820] text-[#F5F0E5]'
                        : 'bg-[#702B27] text-[#F5F0E5]'
                    }`}
                  >
                    {t(leadFiltered.classificationLabel)}
                  </span>
                </div>
                <h3 className="mt-4 font-serif-display text-3xl font-bold text-[#F5F0E5] sm:text-4xl">
                  {t(leadFiltered.title)}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#F5F0E5]/95">
                  {t(leadFiltered.excerpt)}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => selectStory(leadFiltered.contentId)}
                    className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                  >
                    <span>
                      {leadFiltered.contentId === activeStory.contentId
                        ? lang === 'ta'
                          ? 'தற்போது வாசிப்பது'
                          : 'Reading Chapter Below'
                        : lang === 'ta'
                        ? 'கதையைப் படிக்க'
                        : 'Open Editorial Chapter'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#D9C5A3]" />
                  </button>
                  <span className="text-xs text-[#D9C5A3]">
                    {t(leadFiltered.readingTime)}
                  </span>
                </div>
              </div>
            </motion.article>
          )}

          {/* STYLE B/C: Translucent Editorial Story Rows */}
          {restFiltered.length > 0 && (
            <div className="space-y-6">
              {restFiltered.map((story, idx) => {
                const img = getImage(story.imageKey);
                const isSelected = story.contentId === activeStory.contentId;
                const isEven = idx % 2 === 1;

                return (
                  <article
                    key={story.contentId}
                    className={`grid grid-cols-1 gap-6 border border-[#B9954B]/65 p-5 shadow-lg backdrop-blur-md sm:p-6 lg:grid-cols-12 lg:items-center ${
                      isSelected ? 'bg-[#F5F0E5]/95 ring-1 ring-[#B9954B]' : 'bg-[#F5F0E5]/85'
                    }`}
                  >
                    <div
                      className={`relative aspect-[16/9] overflow-hidden border border-[#B9954B]/50 lg:col-span-5 ${
                        isEven ? 'lg:order-2' : ''
                      }`}
                    >
                      <img
                        src={img.src}
                        alt={t(img.alt)}
                        className="h-full w-full object-cover brightness-105 transition-transform duration-500 hover:scale-105"
                        loading="lazy"
                      />
                    </div>

                    <div className="lg:col-span-7 lg:px-4">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="font-mono text-xs font-bold text-[#702B27]">
                          0{idx + 2}
                        </span>
                        <DemoBadge />
                        <span
                          className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                            story.classification === 'documented'
                              ? 'bg-[#382820] text-[#F5F0E5]'
                              : 'bg-[#702B27] text-[#F5F0E5]'
                          }`}
                        >
                          {t(story.classificationLabel)}
                        </span>
                      </div>

                      <h3 className="mt-3 font-serif-display text-2xl font-semibold text-[#382820]">
                        {t(story.title)}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#382820]/90">
                        {t(story.excerpt)}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                        <span className="text-xs text-[#382820]/75">
                          {t(story.readingTime)}
                        </span>
                        <button
                          type="button"
                          onClick={() => selectStory(story.contentId)}
                          className="inline-flex items-center gap-2 border border-[#702B27] bg-[#D9C5A3]/45 px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#702B27] transition-colors hover:bg-[#702B27] hover:text-[#F5F0E5] cursor-pointer"
                        >
                          <span>
                            {isSelected
                              ? lang === 'ta'
                                ? 'தற்போது வாசிப்பது'
                                : 'Reading Below'
                              : lang === 'ta'
                              ? 'கதையைப் படிக்க'
                              : 'Read Chapter'}
                          </span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* STYLE C: Immersive Editorial Chapter Reader over Visible Palm-Leaf Manuscript */}
      <section
        id="story-reader"
        className="relative overflow-hidden border-b border-[#B9954B]/50 py-20 sm:py-24"
      >
        <div className="absolute inset-0">
          <img
            src={readerBgImg.src}
            alt={t(readerBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/28" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <article className="overflow-hidden border border-[#B9954B] bg-[#F5F0E5]/90 shadow-2xl backdrop-blur-md">
            <div className="relative aspect-[16/9] overflow-hidden">
              <img
                src={activeImg.src}
                alt={t(activeImg.alt)}
                className="h-full w-full object-cover brightness-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/55 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-4 border border-[#D9C5A3]/60 bg-[#382820]/65 px-2.5 py-1 text-[10px] tracking-wider uppercase text-[#F5F0E5] backdrop-blur-xs">
                {t(navData.ui.prototypeImageNote)}
              </span>
            </div>

            <div className="p-6 sm:p-12">
              <div className="flex flex-wrap items-center gap-2.5">
                <DemoBadge />
                <span
                  className={`px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase ${
                    activeStory.classification === 'documented'
                      ? 'bg-[#382820] text-[#F5F0E5]'
                      : 'bg-[#702B27] text-[#F5F0E5]'
                  }`}
                >
                  {t(activeStory.classificationLabel)}
                </span>
                <span className="text-xs text-[#382820]/80">
                  • {t(activeStory.readingTime)}
                </span>
              </div>

              <h2 className="mt-6 font-serif-display text-3xl font-bold text-[#382820] sm:text-4xl">
                {t(activeStory.title)}
              </h2>

              <blockquote className="my-8 border-l-4 border-[#B9954B] bg-[#D9C5A3]/40 p-6">
                <Quote className="mb-2 h-5 w-5 text-[#B9954B]" />
                <p className="font-serif-display text-lg italic leading-relaxed text-[#702B27] sm:text-xl">
                  {t(activeStory.pullQuote)}
                </p>
              </blockquote>

              <div className="reading-copy space-y-6 text-base leading-relaxed text-[#382820]/90 sm:text-lg">
                {(activeStory.paragraphs[lang] || activeStory.paragraphs.en).map(
                  (para, i) => (
                    <p key={i}>{para}</p>
                  )
                )}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#B9954B]/45 pt-6">
                <span className="font-mono text-xs text-[#382820]/75">
                  {lang === 'ta' ? 'பதிவு எண்:' : 'Content ID:'}{' '}
                  {activeStory.contentId}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    openSources(
                      activeStory.sourceIds || [],
                      t(activeStory.title)
                    )
                  }
                  className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                  <span>{t(navData.ui.viewSources)}</span>
                </button>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#B9954B]/45 pt-6 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => selectStory(prevStory.contentId)}
                  className="flex items-center gap-3 border border-[#B9954B]/55 bg-[#D9C5A3]/30 p-4 text-left transition-colors hover:border-[#702B27] cursor-pointer"
                >
                  <ArrowLeft className="h-5 w-5 shrink-0 text-[#702B27]" />
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'முந்தைய கதை' : 'Previous Chapter'}
                    </span>
                    <span className="mt-0.5 block font-serif-display text-sm font-semibold text-[#382820]">
                      {t(prevStory.title)}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => selectStory(nextStory.contentId)}
                  className="flex items-center justify-end gap-3 border border-[#B9954B]/55 bg-[#D9C5A3]/30 p-4 text-right transition-colors hover:border-[#702B27] cursor-pointer"
                >
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[#702B27]">
                      {lang === 'ta' ? 'அடுத்த கதை' : 'Next Chapter'}
                    </span>
                    <span className="mt-0.5 block font-serif-display text-sm font-semibold text-[#382820]">
                      {t(nextStory.title)}
                    </span>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-[#702B27]" />
                </button>
              </div>
            </div>
          </article>

          {relatedStories.length > 0 && (
            <div className="mt-14">
              <div className="mb-5 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#F5F0E5] drop-shadow-xs">
                <Sparkles className="h-4 w-4 text-[#D9C5A3]" />
                <span>
                  {lang === 'ta' ? 'தொடர்புடைய கதைகள்' : 'Related Stories'}
                </span>
              </div>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {relatedStories.map((rel) => {
                  const rImg = getImage(rel.imageKey);
                  return (
                    <button
                      key={rel.contentId}
                      type="button"
                      onClick={() => selectStory(rel.contentId)}
                      className="group relative flex min-h-[200px] flex-col justify-end overflow-hidden border border-[#B9954B]/70 p-5 text-left shadow-lg cursor-pointer"
                    >
                      <img
                        src={rImg.src}
                        alt={t(rImg.alt)}
                        className="absolute inset-0 h-full w-full object-cover brightness-105 transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/82 via-[#382820]/25 to-transparent" />
                      <div className="relative z-10">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#D9C5A3]">
                          {t(rel.classificationLabel)}
                        </span>
                        <h4 className="mt-1.5 font-serif-display text-xl font-semibold text-[#F5F0E5]">
                          {t(rel.title)}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
