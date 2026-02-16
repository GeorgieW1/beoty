'use client';

import { useEffect, useRef, useState } from 'react';

interface ParallaxOffset {
  y: number;
  opacity: number;
}

export const useParallax = (speed: number = 0.5) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState<ParallaxOffset>({ y: 0, opacity: 1 });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const elementRect = element.getBoundingClientRect();
      const elementTop = elementRect.top;
      const elementHeight = elementRect.height;
      const windowHeight = window.innerHeight;

      // Calculate scroll progress (0 to 1)
      const scrollProgress =
        (windowHeight - elementTop) / (windowHeight + elementHeight);

      // Apply parallax offset
      const parallaxOffset = scrollProgress * 100 * (1 - speed);
      
      // Calculate opacity based on scroll position
      const opacity = Math.max(0, Math.min(1, scrollProgress + 0.5));

      setOffset({ y: parallaxOffset, opacity });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return { elementRef, offset };
};
