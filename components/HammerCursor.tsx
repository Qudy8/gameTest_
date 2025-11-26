
import React, { useEffect, useState } from 'react';
import { ASSETS } from '../constants';

interface HammerCursorProps {
  isClicking: boolean;
}

export const HammerCursor: React.FC<HammerCursorProps> = ({ isClicking }) => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updatePosition = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updatePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updatePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="custom-cursor fixed pointer-events-none z-[100] transition-transform duration-75 ease-out"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
        // Centered roughly on the handle/head intersection
        transform: `translate(-30%, -30%) rotate(${isClicking ? -45 : 0}deg)`,
      }}
    >
      <img 
        src={ASSETS.HAMMER} 
        alt="Hammer" 
        // Increased size to w-64 h-64 (approx 256px) for massive impact
        className="w-64 h-64 object-contain drop-shadow-2xl"
        style={{
             backgroundColor: 'transparent'
        }}
      />
    </div>
  );
};
