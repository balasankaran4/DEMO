import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, BookOpen, Compass, Mountain } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import templeCityData from '../data/templeCity.json';
import navData from '../data/navigation.json';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import DemoBadge from '../components/DemoBadge';

export default function TempleCity() {
  const { t, lang } = useLanguage();
  const { openSources } = useOutletContext();
  const [selectedZoneId, setSelectedZoneId] = useState(
    templeCityData.cityExploration.zones[0]?.contentId
  );

  const activeZone =
    templeCityData.cityExploration.zones.find(
      (z) => z.contentId === selectedZoneId
    ) || templeCityData.cityExploration.zones[0];

  const activeZoneImg = getImage(activeZone.imageKey);
  const explorerBgImg = getImage('templeTank');
  const splitBgImg = getImage('hillSteps');

  return (
    <div className="bg-[#F5F0E5] text-[#382820]">
      {/* STYLE A: Panoramic City Hero */}
      <Hero
        eyebrow={t(templeCityData.pageMeta.eyebrow)}
        title={t(templeCityData.pageMeta.title)}
        subtitle={t(templeCityData.pageMeta.subtitle)}
        imageKey={templeCityData.pageMeta.imageKey}
        scrollTargetId="city-chapters"
      />

      {/* Alternating STYLE A (Panoramic Landscape) & STYLE B (Editorial Photo Split over Hill Steps) */}
      <section id="city-chapters" className="divide-y divide-[#B9954B]/50">
        {templeCityData.sections.map((sec, idx) => {
          const img = getImage(sec.imageKey);
          const isPanoramic = idx % 2 === 0;

          if (isPanoramic) {
            return (
              <article
                key={sec.contentId}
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
                    <DemoBadge className="mb-4" />
                    <h2 className="font-serif-display text-3xl font-bold text-[#F5F0E5] drop-shadow-sm sm:text-4xl">
                      {t(sec.heading)}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-[#F5F0E5]/95 drop-shadow-xs sm:text-lg">
                      {t(sec.body)}
                    </p>
                    <div className="mt-7 flex flex-wrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() =>
                          openSources(sec.sourceIds || [], t(sec.heading))
                        }
                        className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                        <span>{t(navData.ui.viewSources)}</span>
                      </button>
                      <span className="font-mono text-xs text-[#D9C5A3]">
                        {sec.contentId}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={sec.contentId}
              className="relative overflow-hidden py-14 sm:py-16"
            >
              <div className="absolute inset-0">
                <img
                  src={splitBgImg.src}
                  alt={t(splitBgImg.alt)}
                  className="h-full w-full object-cover brightness-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#382820]/30" />
              </div>

              <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 overflow-hidden border border-[#B9954B]/70 bg-[#F5F0E5]/86 shadow-xl backdrop-blur-md lg:grid-cols-12">
                <div className="relative min-h-[340px] overflow-hidden lg:order-2 lg:col-span-6">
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

                <div className="flex flex-col justify-center p-6 sm:p-12 lg:col-span-6">
                  <DemoBadge className="mb-4 w-fit" />
                  <h2 className="font-serif-display text-3xl font-bold text-[#382820] sm:text-4xl">
                    {t(sec.heading)}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-[#382820]/90 sm:text-lg">
                    {t(sec.body)}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#B9954B]/40 pt-5">
                    <span className="font-mono text-xs text-[#382820]/75">
                      {sec.contentId}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        openSources(sec.sourceIds || [], t(sec.heading))
                      }
                      className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                    >
                      <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                      <span>{t(navData.ui.viewSources)}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* STYLE C: Interactive Geographical Exploration over Visible Temple Tank Landscape */}
      <section className="relative overflow-hidden border-t border-[#B9954B]/50 py-24">
        <div className="absolute inset-0">
          <img
            src={explorerBgImg.src}
            alt={t(explorerBgImg.alt)}
            className="h-full w-full object-cover brightness-105"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-[#382820]/30" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            light
            eyebrow={
              lang === 'ta'
                ? 'மலை முதல் நகரம் வரை'
                : 'Interactive Geographical Exploration'
            }
            title={t(templeCityData.cityExploration.heading)}
            subtitle={t(templeCityData.cityExploration.subtitle)}
            className="mb-12"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-5">
              <div className="border border-[#B9954B]/70 bg-[#F5F0E5]/88 p-5 shadow-lg backdrop-blur-md">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#702B27]">
                    <Compass className="h-4 w-4 text-[#B9954B]" />
                    <span>
                      {lang === 'ta'
                        ? 'மலை–நகர நில அமைப்பு (மாதிரி)'
                        : 'Elevation Profile (Demo)'}
                    </span>
                  </div>
                  <Mountain className="h-5 w-5 text-[#702B27]" />
                </div>

                <svg
                  viewBox="0 0 360 110"
                  className="mt-4 w-full"
                  aria-label={
                    lang === 'ta'
                      ? 'மலை உச்சி முதல் கோயில் நகரம் வரையிலான மாதிரி வரைபடம்'
                      : 'Schematic diagram from hill summit to temple town'
                  }
                >
                  <path
                    d="M 10 95 Q 85 95 130 45 Q 165 12 200 45 Q 250 95 350 95"
                    fill="none"
                    stroke="#702B27"
                    strokeWidth="2.2"
                  />
                  <line
                    x1="10"
                    y1="95"
                    x2="350"
                    y2="95"
                    stroke="#B9954B"
                    strokeOpacity="0.65"
                    strokeDasharray="4 4"
                  />
                  {[
                    { cx: 165, cy: 24, code: '01', id: 'ZONE-DEMO-01', lx: 155, ly: 13 },
                    { cx: 205, cy: 50, code: '02', id: 'ZONE-DEMO-02', lx: 214, ly: 48 },
                    { cx: 255, cy: 84, code: '03', id: 'ZONE-DEMO-03', lx: 260, ly: 76 },
                    { cx: 315, cy: 95, code: '04', id: 'ZONE-DEMO-04', lx: 310, ly: 85 },
                  ].map((node) => {
                    const active = activeZone.contentId === node.id;
                    return (
                      <g
                        key={node.id}
                        onClick={() => setSelectedZoneId(node.id)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={node.cx}
                          cy={node.cy}
                          r={active ? 7 : 5}
                          fill={active ? '#702B27' : '#B9954B'}
                          stroke="#F5F0E5"
                          strokeWidth="2"
                        />
                        <text
                          x={node.lx}
                          y={node.ly}
                          fill={active ? '#702B27' : '#382820'}
                          fontSize="10"
                          fontWeight="bold"
                        >
                          {node.code}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <div className="space-y-3">
                {templeCityData.cityExploration.zones.map((zone) => {
                  const isActive = zone.contentId === activeZone.contentId;
                  return (
                    <button
                      key={zone.contentId}
                      type="button"
                      onClick={() => setSelectedZoneId(zone.contentId)}
                      className={`flex w-full items-start gap-4 border p-4 text-left transition-all cursor-pointer backdrop-blur-md ${
                        isActive
                          ? 'border-[#B9954B] bg-[#702B27]/95 text-[#F5F0E5] shadow-lg'
                          : 'border-[#B9954B]/60 bg-[#F5F0E5]/85 text-[#382820] hover:bg-[#F5F0E5]'
                      }`}
                    >
                      <span
                        className={`flex h-9 w-9 shrink-0 items-center justify-center font-serif-display text-sm font-bold ${
                          isActive
                            ? 'bg-[#D9C5A3] text-[#702B27]'
                            : 'border border-[#B9954B]/55 bg-[#D9C5A3]/40 text-[#702B27]'
                        }`}
                      >
                        {zone.code}
                      </span>
                      <div>
                        <p
                          className={`text-[10px] font-bold uppercase tracking-wider ${
                            isActive ? 'text-[#D9C5A3]' : 'text-[#702B27]'
                          }`}
                        >
                          {t(zone.zoneType)}
                        </p>
                        <h3
                          className={`mt-0.5 font-serif-display text-base font-semibold ${
                            isActive ? 'text-[#F5F0E5]' : 'text-[#382820]'
                          }`}
                        >
                          {t(zone.title)}
                        </h3>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeZone.contentId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden border border-[#B9954B]/70 bg-[#F5F0E5]/88 shadow-xl backdrop-blur-md"
                >
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={activeZoneImg.src}
                      alt={t(activeZoneImg.alt)}
                      className="h-full w-full object-cover brightness-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#382820]/55 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-4 border border-[#D9C5A3]/60 bg-[#382820]/65 px-2.5 py-1 text-[10px] text-[#F5F0E5]">
                      {t(navData.ui.prototypeImageNote)}
                    </span>
                  </div>

                  <div className="p-6 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <DemoBadge />
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#382820]/80">
                        <MapPin className="h-3.5 w-3.5 text-[#702B27]" />
                        {t(activeZone.distanceNote)}
                      </span>
                    </div>

                    <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#702B27]">
                      {t(activeZone.zoneType)}
                    </p>
                    <h3 className="mt-1 font-serif-display text-2xl font-bold text-[#382820] sm:text-3xl">
                      {t(activeZone.title)}
                    </h3>

                    <p className="mt-3 text-base leading-relaxed text-[#382820]/90">
                      {t(activeZone.description)}
                    </p>

                    <div className="mt-5 border-l-2 border-[#B9954B] bg-[#D9C5A3]/35 p-4 text-sm leading-relaxed text-[#382820]">
                      {t(activeZone.documentedConnection)}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#B9954B]/40 pt-4">
                      <span className="font-mono text-xs text-[#382820]/75">
                        {lang === 'ta' ? 'பகுதி எண்:' : 'Zone ID:'}{' '}
                        {activeZone.contentId}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          openSources(
                            activeZone.sourceIds || [],
                            t(activeZone.title)
                          )
                        }
                        className="inline-flex items-center gap-2 border border-[#B9954B] bg-[#702B27] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F5F0E5] hover:bg-[#382820] cursor-pointer"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#D9C5A3]" />
                        <span>{t(navData.ui.viewSources)}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
