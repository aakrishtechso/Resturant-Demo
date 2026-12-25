import { useState } from 'react';
import { Utensils } from 'lucide-react';

export function SafeImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  scale,
  origin,
  loading = 'lazy',
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE1D5] to-[#DFD3C3] text-[#654735] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Utensils className="w-6 h-6 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="font-serif text-base italic opacity-80">{alt}</span>
      </div>
    );
  }

  if (scale) {
    return (
      <div className="w-full h-full overflow-hidden transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
        <img
          src={src}
          alt={alt}
          loading={loading}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
          style={{
            objectPosition,
            transform: `scale(${scale})`,
            transformOrigin: origin,
          }}
        />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={{ objectPosition }}
    />
  );
}
