import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Landmark } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import LanguageSwitcher from './LanguageSwitcher';
import navData from '../data/navigation.json';

export default function Navbar() {
  const { t, lang } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-400 ${
        scrolled || mobileOpen
          ? 'border-b border-[#D4C19A] bg-[#F5F0E5]/95 shadow-sm backdrop-blur-md'
          : 'border-b border-[#D4C19A]/60 bg-[#FFFDF7]/80 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-3"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B9954B] bg-[#702B27] text-[#FFFDF7] transition-colors group-hover:bg-[#30241D]">
            <Landmark className="h-5 w-5 text-[#E9DDC8]" aria-hidden="true" />
          </div>
          <div className="leading-tight">
            <div className="flex items-center gap-2">
              <span className="font-serif-display text-base font-bold tracking-[0.18em] text-[#702B27]">
                {t(navData.brand.code)}
              </span>
              <span className="hidden sm:inline-block h-3 w-[1px] bg-[#B9954B]" />
              <span className="hidden sm:inline-block text-[10px] font-semibold tracking-[0.14em] uppercase text-[#B9954B]">
                {t(navData.brand.location)}
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#30241D] line-clamp-1">
              {lang === 'ta' ? navData.brand.templeTa : navData.brand.templeEn}
            </p>
          </div>
        </Link>

        {/* Desktop Minimal Floating Navigation */}
        <nav
          className="hidden xl:flex items-center gap-1"
          aria-label={
            lang === 'ta' ? 'முதன்மை வழிசெலுத்தல்' : 'Main navigation'
          }
        >
          {navData.navLinks.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-sm font-semibold tracking-wide transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#702B27]'
                    : 'text-[#30241D]/85 hover:text-[#702B27]'
                }`
              }
            >
              {({ isActive }) => (
                <span>
                  <span>{t(item.label)}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute right-3.5 bottom-0 left-3.5 h-[2px] bg-[#B9954B]"
                    />
                  )}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Language Toggle & Mobile Drawer Button */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="inline-flex xl:hidden items-center justify-center border border-[#D4C19A] bg-[#FFFDF7] p-2 text-[#30241D] hover:border-[#702B27] hover:text-[#702B27] cursor-pointer"
            aria-label={
              lang === 'ta' ? 'பட்டியலைத் திற' : 'Toggle navigation menu'
            }
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-[#D4C19A] bg-[#F5F0E5]/98 backdrop-blur-md xl:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
              aria-label={
                lang === 'ta' ? 'கைபேசி வழிசெலுத்தல்' : 'Mobile navigation'
              }
            >
              {navData.navLinks.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `border-b border-[#D4C19A]/45 py-3.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? 'border-l-2 border-l-[#702B27] bg-[#E9DDC8]/60 pl-3 text-[#702B27]'
                        : 'text-[#30241D] hover:text-[#702B27]'
                    }`
                  }
                >
                  {t(item.label)}
                </NavLink>
              ))}
              <div className="mt-4 flex items-center justify-between pt-2 sm:hidden">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#51473D]">
                  {t(navData.footer.languageHeading)}
                </span>
                <LanguageSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
