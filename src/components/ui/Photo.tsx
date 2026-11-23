import { photoUrl, type PhotoKey } from '../../data/images';
import { cn } from '../../lib/cn';

interface PhotoProps {
  photo: PhotoKey;
  /** Empty string marks the photo as decorative. */
  alt: string;
  className?: string;
  /** Widths offered in srcset; the browser picks one using `sizes`. */
  widths?: readonly number[];
  sizes?: string;
  priority?: boolean;
}

/** Responsive, lazy-loaded photo that fills its (positioned) parent. */
export function Photo({
  photo,
  alt,
  className,
  widths = [480, 800, 1200],
  sizes = '(min-width: 1024px) 33vw, 100vw',
  priority,
}: PhotoProps) {
  return (
    <img
      src={photoUrl(photo, widths[widths.length - 1] ?? 1200)}
      srcSet={widths.map((w) => `${photoUrl(photo, w)} ${w}w`).join(', ')}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      // React 18 does not know `fetchpriority` yet, so pass it in lower case.
      {...(priority ? { fetchpriority: 'high' } : {})}
      className={cn('absolute inset-0 size-full object-cover', className)}
    />
  );
}
