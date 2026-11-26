import Image from "next/image";

/**
 * Phone frame for real mobile screenshots.
 *
 * The asset is a portrait capture, so it is shown in a device frame at its
 * native ratio instead of being stretched into a landscape box.
 */
export default function PhoneFrame({
  src,
  alt,
  caption,
  className = "",
  priority = false,
}: {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={className}>
      <div className="relative mx-auto w-full max-w-[248px] rounded-[32px] border border-line-strong bg-deck p-[5px] shadow-lift">
        <div className="relative aspect-[293/631] overflow-hidden rounded-[26px] bg-white">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 60vw, 250px"
            className="object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-2 h-[18px] w-[74px] -translate-x-1/2 rounded-full bg-ink/85"
          />
        </div>
      </div>
      {caption && (
        <p className="mono-label mt-4 text-center text-[10px] text-paper-faint">{caption}</p>
      )}
    </div>
  );
}
