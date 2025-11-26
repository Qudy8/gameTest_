
// User provided sprites
const KROL_IMG = "https://i.ibb.co/yctq5dfn/Chat-GPT-Image-26-2025-10-39-00.png";
const PILL_IMG = "https://i.ibb.co/4nBLpkd9/Remove-all-text-and-logos-from-the-packaging-in-th-1764141014013-Photoroom.png";
const HAMMER_IMG = "https://i.ibb.co/Kc84dzPx/Create-an-image-of-a-hammer-on-a-transparent-backg-1764140466441-Photoroom.png";

// Decoration SVGs
const PIG_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath fill='%23ffacc5' d='M20,60 Q10,50 20,40 L30,30 Q40,10 60,10 T90,40 Q100,60 80,80 T40,90 Q20,80 20,60 Z'/%3E%3Ccircle cx='35' cy='45' r='5' fill='black'/%3E%3Ccircle cx='65' cy='45' r='5' fill='black'/%3E%3Cellipse cx='50' cy='65' rx='15' ry='10' fill='%23ff7aa2'/%3E%3Ccircle cx='45' cy='65' r='3' fill='black'/%3E%3Ccircle cx='55' cy='65' r='3' fill='black'/%3E%3Cpath fill='%23ffacc5' stroke='%23ff7aa2' stroke-width='3' d='M20,40 L10,20 L30,25 Z'/%3E%3Cpath fill='%23ffacc5' stroke='%23ff7aa2' stroke-width='3' d='M80,40 L90,20 L70,25 Z'/%3E%3C/svg%3E`;

const GRASS_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50'%3E%3Cpath fill='%236a9e2d' d='M10,50 Q15,10 20,50 Q25,20 30,50 Q35,5 40,50 Z'/%3E%3C/svg%3E`;

const FLOWER_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50'%3E%3Ccircle cx='25' cy='25' r='10' fill='white'/%3E%3Ccircle cx='25' cy='25' r='5' fill='yellow'/%3E%3Ccircle cx='25' cy='10' r='6' fill='white'/%3E%3Ccircle cx='40' cy='25' r='6' fill='white'/%3E%3Ccircle cx='25' cy='40' r='6' fill='white'/%3E%3Ccircle cx='10' cy='25' r='6' fill='white'/%3E%3C/svg%3E`;

const MUSHROOM_SVG = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 50 50'%3E%3Cpath fill='%23ff5252' d='M5,30 Q25,0 45,30 Z'/%3E%3Crect x='20' y='30' width='10' height='15' fill='%23ffe0b2'/%3E%3Ccircle cx='15' cy='20' r='3' fill='white' opacity='0.7'/%3E%3Ccircle cx='35' cy='15' r='2' fill='white' opacity='0.7'/%3E%3Ccircle cx='25' cy='10' r='3' fill='white' opacity='0.7'/%3E%3C/svg%3E`;

export const ASSETS = {
  KROL: KROL_IMG,
  HAMMER: HAMMER_IMG,
  PILL: PILL_IMG,
  DECO: {
    PIG: PIG_SVG,
    GRASS: GRASS_SVG,
    FLOWER: FLOWER_SVG,
    MUSHROOM: MUSHROOM_SVG
  },
  
  GAME_CONFIG: {
    GRID_SIZE: 9, // 3x3
    GAME_DURATION: 60, // seconds
    INITIAL_SPAWN_INTERVAL: 1000,
    MIN_SPAWN_INTERVAL: 400,
    INITIAL_STAY_DURATION: 1500,
    MIN_STAY_DURATION: 600,
    POINTS_KROL: 10,
    POINTS_PILL: -20,
  }
};

export const GAME_CONFIG = ASSETS.GAME_CONFIG;
