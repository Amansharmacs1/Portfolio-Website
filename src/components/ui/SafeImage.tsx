import { ImageOff } from 'lucide-react';
import { useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallbackLabel?: string;
}

/**
 * Lazy-loaded portfolio image wrapper that gracefully renders a clean fallback
 * badge instead of a broken browser icon if an asset fails to load.
 */
export function SafeImage({
  fallbackLabel,
  alt,
  loading = 'lazy',
  decoding = 'async',
  className = '',
  onError,
  ...rest
}: SafeImageProps) {
  const [hasFailed, setHasFailed] = useState(false);

  if (hasFailed) {
    return (
      <div
        role="img"
        aria-label={alt || fallbackLabel || 'Portfolio media unavailable'}
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 p-3 text-center ${className}`}
      >
        <ImageOff className="w-5 h-5 text-slate-400 mb-1 shrink-0" />
        <span className="text-[11px] font-medium truncate max-w-full">
          {fallbackLabel || alt || 'Preview unavailable'}
        </span>
      </div>
    );
  }

  return (
    <img
      {...rest}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      onError={(e) => {
        setHasFailed(true);
        onError?.(e);
      }}
    />
  );
}
