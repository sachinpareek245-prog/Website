import { useState } from 'react';

interface ResilientImageProps {
  primarySrc: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  primarySrc,
  fallbackSrc,
  alt,
  className = '',
  fallbackLabel = 'Cargo Fleet Vehicle',
}: ResilientImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallback' | 'empty'>('primary');

  if (stage === 'empty') {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-light-surface-container text-light-primary p-6 text-center ${className}`}
      >
        <span className="material-symbols-outlined text-4xl" aria-hidden="true">
          local_shipping
        </span>
        <span className="font-title text-sm font-bold text-light-on-surface">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={stage === 'primary' ? primarySrc : fallbackSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => {
        if (stage === 'primary') {
          setStage('fallback');
        } else {
          setStage('empty');
        }
      }}
      className={className}
    />
  );
}
