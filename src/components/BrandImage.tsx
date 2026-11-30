import { useState } from 'react';

interface BrandImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
}

export function BrandImage({
  src,
  alt,
  className = '',
  fallbackIcon = 'psychology',
}: BrandImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-secondary-container/40 via-surface-container-high to-primary-container/30 text-primary ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="material-symbols-outlined text-[40px]">{fallbackIcon}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
