
import React from 'react';
import { ASSETS } from '../constants';
import { EntityType, GridCell } from '../types';

interface GameCellProps {
  cell: GridCell;
  onWhack: (id: number) => void;
}

export const GameCell: React.FC<GameCellProps> = ({ cell, onWhack }) => {
  const showKrol = cell.type === EntityType.KROL && cell.isVisible;
  const showPill = cell.type === EntityType.PILL && cell.isVisible;

  // If active, use high z-index so it overlaps the cells above/below it visually
  const zIndex = showKrol || showPill ? 'z-40' : 'z-10';

  return (
    <div 
      className={`relative w-full aspect-square cursor-none group ${zIndex}`}
      onMouseDown={(e) => {
        e.preventDefault(); 
        onWhack(cell.id);
      }}
    >
      {/* 
         Base Hole Spot:
         Just a dark circle on the ground.
      */}
      <div className="w-full h-full rounded-full bg-[#3e2723] relative shadow-[inset_0_10px_20px_rgba(0,0,0,0.5)] border-4 border-[#332211]/30 overflow-visible">
        
        {/* Decorative Grass Tufts around the hole */}
        <img src={ASSETS.DECO.GRASS} className="absolute -top-2 left-0 w-8 h-8 -rotate-12 opacity-80" alt="" />
        <img src={ASSETS.DECO.GRASS} className="absolute -bottom-1 -right-2 w-6 h-6 rotate-45 opacity-70" alt="" />

        {/* Content Layer */}
        {/* We use -bottom-4 or similar to position the sprite 'in' the hole but allow it to grow up out of it */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-full flex items-end justify-center pointer-events-none">
          {showKrol && (
            <div className="w-full h-full flex items-end justify-center animate-pop origin-bottom">
              <img
                key={`krol-${cell.key}`}
                src={ASSETS.KROL}
                alt="Krol"
                // Massive scale (180%) so it bursts out of the hole
                className="w-[180%] h-[180%] max-w-none object-contain select-none drop-shadow-2xl translate-y-[15%]"
              />
            </div>
          )}
          
          {showPill && (
            <div key={`pill-${cell.key}`} className="w-full h-full flex items-end justify-center animate-pop origin-bottom">
               <img
                src={ASSETS.PILL}
                alt="Pill"
                // Scaled up
                className="w-[160%] h-[160%] max-w-none object-contain select-none drop-shadow-xl translate-y-[15%]"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
