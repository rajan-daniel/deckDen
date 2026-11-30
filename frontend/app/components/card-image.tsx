"use client";

import { useState, type ReactNode } from "react";

type Props = {
  src: string | null;
  alt: string;
  aspect: string;
  className?: string;
  imgClassName?: string;
  fallback?: ReactNode;
  children?: ReactNode;
};

export function CardImage({ src, alt, aspect, className = "", imgClassName = "", fallback, children }: Props) {
  const [failed, setFailed] = useState(false);
  const showImage = src && !failed;

  return (
    <div className={`relative overflow-hidden bg-[#16161b] ${className}`} style={{ aspectRatio: aspect }}>
      {showImage ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          draggable={false}
          onError={() => setFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover ${imgClassName}`}
        />
      ) : (
        fallback ?? (
          <div className="absolute inset-0 flex items-center justify-center bg-[#101014] p-2 text-center">
            <span className="line-clamp-4 text-xs font-medium text-neutral-300">{alt}</span>
          </div>
        )
      )}
      {children}
    </div>
  );
}
