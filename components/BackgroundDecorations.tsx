
import React, { useMemo } from 'react';
import { ASSETS } from '../constants';

export const BackgroundDecorations: React.FC = () => {
  // Generate random decoration items only once
  const items = useMemo(() => {
    const decorations = [];
    const count = 30; // Number of items

    for (let i = 0; i < count; i++) {
      const type = Math.random();
      let src = ASSETS.DECO.GRASS;
      let size = 30 + Math.random() * 20;
      let zIndex = 0;
      let opacity = 0.6 + Math.random() * 0.4;

      if (type > 0.9) {
        src = ASSETS.DECO.PIG;
        size = 50 + Math.random() * 30;
      } else if (type > 0.8) {
        src = ASSETS.DECO.MUSHROOM;
        size = 30 + Math.random() * 20;
      } else if (type > 0.7) {
        src = ASSETS.DECO.FLOWER;
        size = 20 + Math.random() * 20;
      }

      decorations.push({
        id: i,
        src,
        top: Math.random() * 100,
        left: Math.random() * 100,
        size,
        opacity,
        rotation: (Math.random() - 0.5) * 20,
      });
    }
    return decorations;
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {items.map((item) => (
        <img
          key={item.id}
          src={item.src}
          alt="deco"
          className="absolute transition-transform"
          style={{
            top: `${item.top}%`,
            left: `${item.left}%`,
            width: `${item.size}px`,
            height: `${item.size}px`,
            opacity: item.opacity,
            transform: `rotate(${item.rotation}deg)`,
          }}
        />
      ))}
      
      {/* Add a subtle vignette/gradient for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#8cc63f]/0 via-[#8cc63f]/10 to-[#5a8c20]/40 pointer-events-none" />
    </div>
  );
};
