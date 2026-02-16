'use client';

import { useEffect, useState } from 'react';

interface CursorPosition {
  x: number;
  y: number;
}

export const CustomCursor = () => {
  const [position, setPosition] = useState<CursorPosition>({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Detect hover on interactive elements
    const handleMouseOver = (e: Event) => {
      const target = e.target as HTMLElement;
      if (
        target.matches('a') ||
        target.matches('button') ||
        target.matches('[role="button"]') ||
        target.matches('input') ||
        target.closest('a, button, [role="button"], input')
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = () => {
      setIsHovering(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseover', handleMouseOver);
    document.addEventListener('mouseout', handleMouseOut);

    // Hide default cursor
    document.body.style.cursor = 'none';

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseover', handleMouseOver);
      document.removeEventListener('mouseout', handleMouseOut);
      document.body.style.cursor = 'auto';
    };
  }, []);

  return (
    <>
      {/* Outer ring cursor */}
      <div
        className={`pointer-events-none fixed top-0 left-0 w-8 h-8 border-2 border-amber-500 rounded-full mix-blend-screen z-[9999] transition-all duration-300 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        } ${isHovering ? 'scale-150 border-amber-400' : 'scale-100'}`}
        style={{
          transform: `translate(calc(${position.x}px - 50%), calc(${position.y}px - 50%))`,
        }}
      />

      {/* Inner dot */}
      <div
        className={`pointer-events-none fixed top-0 left-0 w-2 h-2 bg-amber-500 rounded-full z-[9999] transition-all duration-200 ${
          isVisible ? 'opacity-100' : 'opacity-0'
        }`}
        style={{
          transform: `translate(calc(${position.x}px - 50%), calc(${position.y}px - 50%))`,
        }}
      />
    </>
  );
};
