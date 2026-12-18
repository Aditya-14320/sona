interface SmartPhotoProps {
  src: string;
  alt: string;
  /** Tailwind aspect ratio class, e.g. 'aspect-[16/9]' or 'aspect-[4/3]' */
  aspectClass?: string;
  /** Optional class applied to the outer container */
  className?: string;
  /** Use 'contain' (default) to guarantee zero cropping for any aspect ratio */
  mode?: 'contain' | 'cover';
  /** Focal position when using cover mode */
  objectPosition?: string;
  /** Tone for the soft blurred backdrop behind contain images */
  backdrop?: 'dark' | 'polaroid';
  loading?: 'lazy' | 'eager';
}

export function SmartPhoto({
  src,
  alt,
  aspectClass = 'aspect-[16/10]',
  className = '',
  mode = 'contain',
  objectPosition = 'center',
  backdrop = 'dark',
  loading = 'lazy',
}: SmartPhotoProps) {
  const bgTint =
    backdrop === 'polaroid'
      ? 'bg-[#2a121c]'
      : 'bg-[#12060c]';

  if (mode === 'cover') {
    return (
      <div className={`relative w-full overflow-hidden ${aspectClass} ${bgTint} ${className}`}>
        <img
          src={src}
          alt={alt}
          loading={loading}
          style={{ objectPosition }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div className={`relative w-full overflow-hidden ${aspectClass} ${bgTint} ${className}`}>
      {/* Soft blurred ambient fill so portrait & landscape photos both look seamless with zero cropping */}
      <img
        src={src}
        alt=""
        aria-hidden="true"
        loading={loading}
        className="pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl saturate-125"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-black/20"
      />
      {/* Crisp, full uncropped foreground image */}
      <img
        src={src}
        alt={alt}
        loading={loading}
        className="relative z-10 h-full w-full object-contain transition duration-700 group-hover:scale-[1.03]"
      />
    </div>
  );
}
