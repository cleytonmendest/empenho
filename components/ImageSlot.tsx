import Image from 'next/image';

/**
 * Placeholder image slot — mirrors the prototype's <image-slot>.
 *
 * Pass a real `src` to drop in a photo (recommended once the loja sends
 * their pictures); without one it shows a branded empty state with the
 * `placeholder` caption. Sizing/shape come from CSS on the wrapper class.
 */
export default function ImageSlot({
  src,
  alt,
  placeholder,
  className = '',
}: {
  src?: string;
  alt?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={`image-slot ${className}`.trim()}>
      {src ? (
        <Image src={src} alt={alt ?? placeholder ?? ''} fill sizes="(max-width:980px) 100vw, 50vw" style={{ objectFit: 'cover' }} />
      ) : (
        <div className="image-slot-empty">
          <i className="ph ph-image" aria-hidden="true" />
          <span>{placeholder}</span>
        </div>
      )}
    </div>
  );
}
