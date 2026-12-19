import { Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import navData from '../data/navigation.json';

export default function DemoBadge({ variant = 'demo', className = '' }) {
  const { t } = useLanguage();
  const text =
    variant === 'source'
      ? t(navData.ui.sampleRefBadge)
      : t(navData.ui.demoBadge);

  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-[#D4C19A] bg-[#FFFDF7]/92 px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase text-[#702B27] backdrop-blur-xs ${className}`}
    >
      <Info className="h-3 w-3 shrink-0 text-[#755600]" aria-hidden="true" />
      <span>{text}</span>
    </span>
  );
}
