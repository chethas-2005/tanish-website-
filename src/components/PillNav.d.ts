import type { CSSProperties, ElementType, FC, MouseEvent, ReactNode } from 'react';

export interface PillNavItem {
  label: ReactNode;
  href: string;
  ariaLabel?: string;
  [key: string]: unknown;
}

export interface PillNavProps {
  logo?: ReactNode;
  logoAlt?: string;
  logoHref?: string;
  items?: PillNavItem[];
  activeHref?: string;
  defaultActiveIndex?: number;
  onItemClick?: (...args: any[]) => void;
  linkComponent?: ElementType;
  theme?: string;
  layout?: string;
  size?: string;
  surface?: string;
  itemStyle?: string;
  hoverEffect?: string;
  indicator?: string;
  highlightColor?: string;
  highlightTextColor?: string;
  barColor?: string;
  textColor?: string;
  bounce?: number;
  stretch?: number;
  intro?: boolean;
  collapse?: string;
  onMenuToggle?: (open: boolean) => void;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

declare const PillNav: FC<PillNavProps>;
export default PillNav;
