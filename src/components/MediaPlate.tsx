import { useState } from 'react';
import { Volume2 } from 'lucide-react';

interface MediaPlateProps {
  src?: string;
  alt: string;
  title: string;
  subtitle?: string;
  aspectClass?: string;
  className?: string;
  variant?: 'photo' | 'acoustic';
  imageClassName?: string;
}

export function MediaPlate({
  src,
  alt,
  title,
  subtitle,
  aspectClass = 'aspect-[4/3]',
  className = '',
  variant = 'photo',
  imageClassName = '',
}: MediaPlateProps) {
  const [failed, setFailed] = useState(false);

  const showFallback = variant === 'acoustic' || !src || failed;

  return (
    <div
      className={`relative overflow-hidden bg-[#181816] border border-[rgba(242,236,225,0.1)] ${aspectClass} ${className}`}
    >
      {!showFallback ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${imageClassName}`}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full flex-col justify-between p-6 sm:p-8 bg-gradient-to-br from-[#1C1B18] via-[#151513] to-[#0F0F0E]"
        >
          <div className="flex items-center justify-between text-[11px] tracking-[0.14em] uppercase text-[#8B8375]">
            <span>Acoustic Study</span>
            <Volume2 className="h-4 w-4 text-[#C8A25A]/80" aria-hidden="true" />
          </div>

          <div className="my-auto py-4">
            <svg
              viewBox="0 0 420 120"
              className="w-full h-24 sm:h-28 text-[#C8A25A]"
              fill="none"
              aria-hidden="true"
            >
              {[20, 40, 60, 80, 100].map((y) => (
                <line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="420"
                  y2={y}
                  stroke="rgba(242, 236, 225, 0.1)"
                  strokeWidth="1"
                />
              ))}
              <path
                d="M0 60 C35 20, 65 20, 100 60 C135 100, 165 100, 200 60 C235 20, 265 20, 300 60 C335 100, 365 100, 420 45"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeOpacity="0.88"
              />
              <path
                d="M0 60 C55 40, 90 80, 145 60 C200 40, 235 84, 290 54 C345 24, 380 72, 420 60"
                stroke="rgba(242, 236, 225, 0.35)"
                strokeWidth="1"
              />
              <circle cx="100" cy="60" r="3" fill="currentColor" />
              <circle cx="200" cy="60" r="3" fill="currentColor" />
              <circle cx="300" cy="60" r="3" fill="currentColor" />
            </svg>
          </div>

          <div className="border-t border-[rgba(242,236,225,0.1)] pt-4">
            <p className="font-display text-2xl text-[#F2ECE1] leading-tight">{title}</p>
            {subtitle && <p className="mt-1 text-xs text-[#B0A899]">{subtitle}</p>}
          </div>
        </div>
      )}
    </div>
  );
}
