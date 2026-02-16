'use client';

import { useEffect, useRef, useState } from 'react';

interface MagneticElementProps {
  x: number;
  y: number;
  elementX: number;
  elementY: number;
  distance: number;
}

export const useMagneticCursor = (strength: number = 0.5) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleMouseMove = (e: MouseEvent) => {
      const elementRect = element.getBoundingClientRect();
      const elementCenterX = elementRect.left + elementRect.width / 2;
      const elementCenterY = elementRect.top + elementRect.height / 2;

      const mouseX = e.clientX;
      const mouseY = e.clientY;

      const distanceX = mouseX - elementCenterX;
      const distanceY = mouseY - elementCenterY;
      const distance = Math.sqrt(distanceX ** 2 + distanceY ** 2);

      // Magnetic effect radius
      const magneticRadius = 200;

      if (distance < magneticRadius) {
        const angle = Math.atan2(distanceY, distanceX);
        const magneticPullDistance = (magneticRadius - distance) * strength;
        const moveX = Math.cos(angle) * magneticPullDistance;
        const moveY = Math.sin(angle) * magneticPullDistance;

        setPosition({ x: moveX, y: moveY });
      } else {
        setPosition({ x: 0, y: 0 });
      }
    };

    const handleMouseLeave = () => {
      setPosition({ x: 0, y: 0 });
    };

    document.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [strength]);

  return { elementRef, position };
};
