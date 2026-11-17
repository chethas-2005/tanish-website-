'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import './TrueFocus.css';

export interface TrueFocusProps {
  sentence?: string;
  separator?: string;
  manualMode?: boolean;
  blurAmount?: number;
  borderColor?: string;
  glowColor?: string;
  animationDuration?: number;
  pauseBetweenAnimations?: number;
  className?: string;
  fontSize?: string;
  fontFamily?: string;
  fontWeight?: number | string;
  color?: string;
}

const TrueFocus: React.FC<TrueFocusProps> = ({
  sentence = 'True Focus',
  separator = ' ',
  manualMode = false,
  blurAmount = 2,
  borderColor = '#8B302E',
  glowColor = 'rgba(139, 48, 46, 0.18)',
  animationDuration = 0.6,
  pauseBetweenAnimations = 1.2,
  className = '',
  fontSize,
  fontFamily,
  fontWeight,
  color = 'inherit',
}) => {
  const words = sentence.split(separator);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [lastActiveIndex, setLastActiveIndex] = useState<number | null>(null);

  const containerRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const [focusRect, setFocusRect] = useState({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  });

  useEffect(() => {
    if (manualMode || words.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentIndex((previousIndex) => {
        return (previousIndex + 1) % words.length;
      });
    }, (animationDuration + pauseBetweenAnimations) * 1000);

    return () => clearInterval(interval);
  }, [
    manualMode,
    animationDuration,
    pauseBetweenAnimations,
    words.length,
  ]);

  const updateFocusRect = useCallback(() => {
    // Defer until after paint so mobile layout/font renders are complete
    requestAnimationFrame(() => {
      if (
        currentIndex < 0 ||
        !containerRef.current ||
        !wordRefs.current[currentIndex]
      ) {
        return;
      }

      const containerRect = containerRef.current.getBoundingClientRect();
      const activeRect = wordRefs.current[currentIndex]!.getBoundingClientRect();

      setFocusRect({
        x: activeRect.left - containerRect.left,
        y: activeRect.top - containerRect.top,
        width: activeRect.width,
        height: activeRect.height,
      });
    });
  }, [currentIndex]);

  useEffect(() => {
    updateFocusRect();

    window.addEventListener('resize', updateFocusRect);
    // Also handle orientation changes on mobile
    window.addEventListener('orientationchange', updateFocusRect);

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && containerRef.current) {
      resizeObserver = new ResizeObserver(() => {
        updateFocusRect();
      });
      resizeObserver.observe(containerRef.current);
    }

    if (document.fonts) {
      document.fonts.ready.then(updateFocusRect);
    }

    return () => {
      window.removeEventListener('resize', updateFocusRect);
      window.removeEventListener('orientationchange', updateFocusRect);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [updateFocusRect]);

  const handleMouseEnter = (index: number) => {
    if (manualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
    }
  };

  const handleMouseLeave = () => {
    if (manualMode && lastActiveIndex !== null) {
      setCurrentIndex(lastActiveIndex);
    }
  };

  const handleFocus = (index: number) => {
    if (manualMode) {
      setLastActiveIndex(index);
      setCurrentIndex(index);
    }
  };

  return (
    <span
      ref={containerRef as React.RefObject<HTMLSpanElement>}
      className={`focus-container ${className}`}
      style={{
        '--true-focus-font-size': fontSize || 'inherit',
        '--true-focus-font-family': fontFamily || 'inherit',
        '--true-focus-font-weight': fontWeight || 'inherit',
        '--true-focus-text-color': color,
        '--true-focus-blur': `${blurAmount}px`,
        '--true-focus-border-color': borderColor,
        '--true-focus-glow-color': glowColor,
        '--true-focus-duration': `${animationDuration}s`,
      } as React.CSSProperties}
    >
      {words.map((word, index) => {
        const isActive = index === currentIndex;

        return (
          <span
            key={`${word}-${index}`}
            ref={(element) => {
              wordRefs.current[index] = element;
            }}
            className={[
              'focus-word',
              isActive ? 'active' : '',
              manualMode ? 'manual' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            style={{
              filter: isActive
                ? 'blur(0px)'
                : `blur(${blurAmount}px)`,
            }}
            onMouseEnter={() => handleMouseEnter(index)}
            onMouseLeave={handleMouseLeave}
            onFocus={() => handleFocus(index)}
            tabIndex={manualMode ? 0 : undefined}
          >
            {word}
          </span>
        );
      })}

      <motion.span
        className="focus-frame"
        animate={{
          x: focusRect.x,
          y: focusRect.y,
          width: focusRect.width,
          height: focusRect.height,
          opacity: currentIndex >= 0 ? 1 : 0,
        }}
        transition={{
          duration: animationDuration,
          ease: 'easeInOut',
        }}
        style={{
          '--true-focus-border-color': borderColor,
          '--true-focus-glow-color': glowColor,
        } as React.CSSProperties}
        aria-hidden="true"
      >
        <span className="corner top-left" />
        <span className="corner top-right" />
        <span className="corner bottom-left" />
        <span className="corner bottom-right" />
      </motion.span>
    </span>
  );
};

export default TrueFocus;
