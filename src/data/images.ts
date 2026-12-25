import roof1 from '../assets/images/hero/roof-1.jpg';
import roof2 from '../assets/images/hero/roof-2.jpg';
import slateRoofTiles from '../assets/images/sections/slate-roof-tiles.jpg';
import chimneyBrickwork from '../assets/images/sections/chimney-brickwork.jpg';
import rooferWork from '../assets/images/sections/roofer-work.jpg';
import pantileRoof from '../assets/images/work/pantile-roof.jpg';
import chimneyRepointing from '../assets/images/work/chimney-repointing.jpg';
import yorkStoneExterior from '../assets/images/work/york-stone-exterior.jpg';

export interface ImageAsset {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: string;
}

export const HERO_IMAGES: ImageAsset[] = [
  {
    src: '/images/hero/hero-1-slate-roofer.webp',
    alt: 'Roofer working safely on scaffolding repairing slate roof tiles and guttering',
    caption: 'Slate Roof Repairs',
    objectPosition: 'center center',
  },
  {
    src: roof1,
    alt: 'Traditional pitched roof tiles, ridges and chimney stack',
    caption: 'Re Roofs & Ridges',
    objectPosition: 'center center',
  },
  {
    src: '/images/hero/hero-2-brick-terrace.webp',
    alt: 'Traditional brick residential street with slate roofs and bay windows',
    caption: 'Fascias & Roofline',
    objectPosition: 'center center',
  },
  {
    src: roof2,
    alt: 'Pitched roof tiles and chimney brickwork in clear daylight',
    caption: 'Chimney & Lead Work',
    objectPosition: 'center center',
  },
];

export const INTRO_STICKY_IMAGE: ImageAsset = {
  src: rooferWork,
  alt: 'Experienced local roofer working on a pitched residential roof',
  objectPosition: 'center center',
};

export interface WorkStory {
  id: string;
  tag: string;
  title: string;
  area: string;
  summary: string;
  details: string[];
  servicesUsed: string[];
  beforeImage: ImageAsset;
  afterImage: ImageAsset;
}

export const WORK_DISCLAIMER =
  'Demo photography is shown for illustration and will be replaced with Mike Ledger’s own job photos on the live website.';

export const VERIFIED_WORK_STORIES: WorkStory[] = [
  {
    id: 'full-reroof',
    tag: 'Full Re-Roof',
    title: 'Complete Slate Re-Roof, Chimney Repointing & New Roofline',
    area: 'Hessle / Hull (Verified job scope)',
    summary:
      'Old slate removed, new laths and breathable felt fitted, angled ridge tiles installed, original York stone copings carefully reused, new leadwork completed, chimney repointed with pots refitted, and new fascia and guttering installed.',
    details: [
      'Old slate stripped and replaced with new laths & felt',
      'Angled ridge tiles installed & York stone copings reused',
      'New leadwork, chimney repointing & pots refitted',
      'New fascia and guttering fitted',
    ],
    servicesUsed: ['Re Roofs', 'Slate Work', 'Lead Work', 'Pointing & Chimney Work', 'Fascias & Guttering'],
    beforeImage: {
      src: chimneyRepointing,
      alt: 'Brickwork and mortar joints prior to repointing and roofline renewal',
      objectPosition: 'center center',
    },
    afterImage: {
      src: '/images/hero/hero-1-slate-roofer.webp',
      alt: 'Completed slate roof, chimney repointing and guttering installation',
      objectPosition: 'center 40%',
    },
  },
  {
    id: 'pantile-repair',
    tag: 'Pantile & Flat Roof Tie-In',
    title: 'Pantile Roof Repair Stopping Bathroom Water Ingress',
    area: 'East Yorkshire (Verified job scope)',
    summary:
      'Resolved persistent water entering a bathroom where an adjoining flat roof had not been tied into the main pantile roof correctly—correcting the junction and making the roof watertight.',
    details: [
      'Diagnosed flat-to-main pantile roof junction leak',
      'Corrected the tie-in detail to prevent water entry',
      'Pantile alignment and weatherproofing restored',
    ],
    servicesUsed: ['Pantile Roof Repairs', 'Roof Repairs', 'Felt Roofs', 'Lead Work'],
    beforeImage: {
      src: yorkStoneExterior,
      alt: 'Traditional exterior roof junction and upper brickwork inspection',
      objectPosition: 'center 58%',
    },
    afterImage: {
      src: pantileRoof,
      alt: 'Clay pantile roof tiles neatly aligned and weatherproofed',
      objectPosition: 'center center',
    },
  },
  {
    id: 'chimney-ridge-upkeep',
    tag: 'Chimneys & Ridges',
    title: 'Chimney Repointing, Ridge Tiles & Slate Maintenance',
    area: 'Kirk Ella & Hull (Verified job scope)',
    summary:
      'Re-bedding loose ridge tiles, repointing weathered chimney brickwork, checking lead flashings and clearing or replacing damaged guttering across local East Yorkshire homes.',
    details: [
      'Chimney brickwork repointed and pots checked',
      'Ridge tiles re-bedded cleanly along the apex',
      'Slate and guttering inspected for weather-tightness',
    ],
    servicesUsed: ['Pointing & Chimney Work', 'Slate Work', 'Roof Repairs', 'Fascias & Guttering'],
    beforeImage: {
      src: chimneyBrickwork,
      alt: 'Traditional brick chimney stack and roofline masonry',
      objectPosition: 'center 62%',
    },
    afterImage: {
      src: slateRoofTiles,
      alt: 'Clean pitched slate roof tiles and ridge line',
      objectPosition: 'center center',
    },
  },
];
