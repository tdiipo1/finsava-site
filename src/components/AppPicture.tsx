/**
 * A picture of the app itself, taken with invented accounts. `phone` is the
 * same screen as a phone shows it, so its figures stay readable there.
 */
interface Source { src: string; width: number; height: number }

export default function AppPicture({ alt, wide, phone, eager = false, className = "" }: {
  alt: string; wide: Source; phone?: Source; eager?: boolean; className?: string;
}) {
  return (
    <picture>
      {phone && <source media="(max-width: 639px)" srcSet={phone.src} width={phone.width} height={phone.height} />}
      <img
        src={wide.src}
        width={wide.width}
        height={wide.height}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
        className={`h-auto w-full rounded-2xl border border-[var(--card-border)] ${className}`}
      />
    </picture>
  );
}
