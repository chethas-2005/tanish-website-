import type { CSSProperties, FC, ReactNode } from 'react';

export interface FlexCarouselItem {
  src: string;
  alt?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  [key: string]: unknown;
}

export interface FlexCarouselProps {
  items?: FlexCarouselItem[];
  preset?: string;
  intro?: string;
  cardHeight?: number;
  gap?: number;
  radius?: number;
  fit?: string;
  lensWidth?: number;
  lensHeight?: number;
  tilt?: number;
  roundness?: number;
  bend?: number;
  reach?: number;
  curl?: number;
  dispersion?: number;
  liquid?: number;
  followCursor?: boolean | number;
  squeeze?: number;
  focusOnClick?: boolean;
  autoplay?: boolean;
  interval?: number;
  captions?: boolean;
  captureWheel?: boolean;
  onChange?: (index: number) => void;
  onSelect?: (...args: any[]) => void;
  className?: string;
  style?: CSSProperties;
}

declare const FlexCarousel: FC<FlexCarouselProps>;
export default FlexCarousel;
