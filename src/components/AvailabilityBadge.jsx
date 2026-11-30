import { useLanguage } from '../context/useLanguage';

// Green "available for work-study" pill with a pulsing dot
const AvailabilityBadge = ({ className = '' }) => {
  const { t } = useLanguage();
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-[rgba(34,197,94,0.3)] bg-[rgba(34,197,94,0.07)] px-[0.9rem] py-[0.4rem] ${className}`}>
      <span aria-hidden="true" className="inline-block size-[7px] animate-status-pulse rounded-full bg-[#22c55e] shadow-[0_0_8px_#22c55e]" />
      <span className="text-[0.72rem] font-medium tracking-[0.03em] text-[#86efac]">
        {t.hero.available}
      </span>
    </span>
  );
};

export default AvailabilityBadge;
