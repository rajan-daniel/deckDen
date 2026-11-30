import type { CSSProperties } from "react";

export function revealDelay(ms: number): CSSProperties {
  return { "--reveal-delay": `${ms}ms` } as CSSProperties;
}

export function itemIndex(i: number): CSSProperties {
  return { "--i": i } as CSSProperties;
}

export function enterDelay(ms: number): CSSProperties {
  return { "--d": `${ms}ms` } as CSSProperties;
}

export function enterRise(distance: string): CSSProperties {
  return { "--rise": distance } as CSSProperties;
}

export function staggerGap(ms: number): CSSProperties {
  return { "--stagger": `${ms}ms` } as CSSProperties;
}

export function parallax(percent: number): CSSProperties {
  return { "--parallax": percent } as CSSProperties;
}

export function motionStyle(...styles: CSSProperties[]): CSSProperties {
  return Object.assign({}, ...styles);
}
