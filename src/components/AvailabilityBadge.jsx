import { useLanguage } from '../context/useLanguage';

// Glass pill with a pulsing green dot, laid over the profile photo
const AvailabilityBadge = ({ className = '' }) => {
  const { t } = useLanguage();
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-white/15 bg-[rgba(9,9,15,0.55)] px-3 py-1.5 shadow-[0_4px_20px_rgba(0,0,0,0.35)] backdrop-blur-md ${className}`}>
      <span aria-hidden="true" className="inline-block size-[7px] shrink-0 animate-status-pulse rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
      <span className="text-[0.74rem] font-medium tracking-[0.02em] whitespace-nowrap text-[#f4f4f8]">
        {t.about.availability}
      </span>
    </span>
  );
};

export default AvailabilityBadge;
