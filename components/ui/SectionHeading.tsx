interface SectionHeadingProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
}

export default function SectionHeading({
  badge,
  title,
  subtitle,
  align = 'center',
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <div className={`flex flex-col gap-3 mb-12 ${isCenter ? 'items-center text-center' : 'items-start text-left'}`}>
      {badge && (
        <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-sky-100/60 text-ocean-blue tracking-wider uppercase border border-sky-200/40 w-max shadow-2xs">
          {badge}
        </span>
      )}
      <h2 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl text-navy-text tracking-tight max-w-3xl leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-base text-slate-500 font-medium max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
