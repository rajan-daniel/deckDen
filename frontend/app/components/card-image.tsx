"use client";

import { useCallback, type CSSProperties, type ReactNode } from "react";
import { DEFAULT_CARD_ASPECT } from "@/lib/games";

type Props = {
  src: string | null | undefined;
  alt: string;
  aspect?: string;
  className?: string;
  style?: CSSProperties;
  imgClassName?: string;
  priority?: boolean;
  fallback?: ReactNode;
  fallbackClassName?: string;
  children?: ReactNode;
};

export function CardImage({
  src,
  alt,
  aspect = DEFAULT_CARD_ASPECT,
  className = "",
  style,
  imgClassName = "",
  priority = false,
  fallback,
  fallbackClassName = "",
  children,
}: Props) {
  const attach = useCallback((img: HTMLImageElement | null) => {
    if (img?.complete) {
      img.dataset.state = img.naturalWidth > 0 ? "loaded" : "error";
    }
  }, []);

  const fallbackContent = fallback ?? (
    <span className="line-clamp-4 text-xs font-medium text-neutral-300">{alt}</span>
  );

  return (
    <div
      className={`card-image skeleton relative overflow-hidden ${className}`}
      style={{ aspectRatio: aspect, ...style }}
    >
      {src ? (
        <>
          <img
            key={src}
            ref={attach}
            src={src}
            alt={alt}
            data-state="loading"
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            onLoad={(e) => {
              e.currentTarget.dataset.state = "loaded";
            }}
            onError={(e) => {
              e.currentTarget.dataset.state = "error";
            }}
            className={`peer card-image-img ${imgClassName}`}
          />
          <div
            className={`card-image-fallback hidden peer-data-[state=error]:flex ${fallbackClassName}`}
          >
            {fallbackContent}
          </div>
        </>
      ) : (
        <div className={`card-image-fallback flex ${fallbackClassName}`}>{fallbackContent}</div>
      )}
      {children}
    </div>
  );
}
