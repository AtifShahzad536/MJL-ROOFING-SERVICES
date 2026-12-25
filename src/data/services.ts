import roof1 from '../assets/images/hero/roof-1.jpg';
import roof2 from '../assets/images/hero/roof-2.jpg';
import slateRoofTiles from '../assets/images/sections/slate-roof-tiles.jpg';
import chimneyBrickwork from '../assets/images/sections/chimney-brickwork.jpg';
import rooferWork from '../assets/images/sections/roofer-work.jpg';
import pantileRoof from '../assets/images/work/pantile-roof.jpg';
import chimneyRepointing from '../assets/images/work/chimney-repointing.jpg';
import yorkStoneExterior from '../assets/images/work/york-stone-exterior.jpg';

export interface RoofingService {
  id: string;
  number: string;
  title: string;
  description: string;
  scope: string;
  tags: [string, string];
  image: string;
  imageAlt: string;
  objectPosition?: string;
}

export const ROOFING_SERVICES: RoofingService[] = [
  {
    id: 're-roofs',
    number: '01',
    title: 'Re Roofs',
    description:
      'Complete roof replacements—stripping worn coverings, fitting new laths and breathable felt, installing ridge tiles, reusing sound York stone copings and completing new leadwork.',
    scope: 'Full strip & re-cover',
    tags: ['New laths & felt', 'Ridge & copings'],
    image: '/images/hero/hero-1-slate-roofer.webp',
    imageAlt: 'Roofer working on a complete slate re-roof and guttering installation',
    objectPosition: 'center center',
  },
  {
    id: 'roof-repairs',
    number: '02',
    title: 'Roof Repairs',
    description:
      'Targeted repairs for slipped tiles, storm-dislodged ridges, valley leaks and poorly tied-in flat-to-pitched roof junctions to stop water entering your home.',
    scope: 'Leak & tile repairs',
    tags: ['Leak diagnosis', 'Tile & ridge repair'],
    image: rooferWork,
    imageAlt: 'Experienced roofer carrying out pitched roof repair work',
    objectPosition: 'center 35%',
  },
  {
    id: 'felt-roofs',
    number: '03',
    title: 'Felt Roofs',
    description:
      'Repairing and renewing felt roofs on bays, dormers, garages and rear extensions—ensuring watertight ties into adjoining pitched roofs.',
    scope: 'Flat roof felt work',
    tags: ['Bays & dormers', 'Watertight tie-ins'],
    image: roof1,
    imageAlt: 'Pitched and flat roof junction with chimney and weatherproofing',
    objectPosition: 'center center',
  },
  {
    id: 'slate-work',
    number: '04',
    title: 'Slate Work',
    description:
      'Replacing slipped or cracked natural and man-made slates, dressing lead flashings and maintaining traditional slate roof pitches.',
    scope: 'Natural & pitched slate',
    tags: ['Slipped slates', 'Pitch maintenance'],
    image: slateRoofTiles,
    imageAlt: 'Traditional pitched slate roof tiles and ridge line',
    objectPosition: 'center center',
  },
  {
    id: 'lead-work',
    number: '05',
    title: 'Lead Work',
    description:
      'Properly dressed lead flashings around chimneys, abutment walls, bays and valleys to keep vulnerable roof junctions dry.',
    scope: 'Flashings & valleys',
    tags: ['Chimney flashings', 'Valleys & bays'],
    image: roof2,
    imageAlt: 'Roof tiles, chimney abutment and lead flashing junction',
    objectPosition: 'center center',
  },
  {
    id: 'fascias-soffits-guttering',
    number: '06',
    title: 'Fascias, Soffits & Guttering',
    description:
      'Repairing and replacing fascias, soffits and rainwater guttering so water drains cleanly away from walls and foundations.',
    scope: 'Roofline & drainage',
    tags: ['Fascias & soffits', 'Guttering renewal'],
    image: '/images/hero/hero-2-brick-terrace.webp',
    imageAlt: 'Brick terrace roofline with fascias, soffits and rainwater guttering',
    objectPosition: 'center 35%',
  },
  {
    id: 'pointing-chimney',
    number: '07',
    title: 'Pointing & Chimney Work',
    description:
      'Chimney repointing, refitting chimney pots, ridge tile bedding and mortar pointing along gables and copings.',
    scope: 'Chimneys & ridge tiles',
    tags: ['Chimney repointing', 'Pots & copings'],
    image: chimneyRepointing,
    imageAlt: 'Traditional brickwork and mortar repointing detail',
    objectPosition: 'center center',
  },
  {
    id: 'pantile-repairs',
    number: '08',
    title: 'Pantile Roof Repairs',
    description:
      'Replacing cracked clay pantiles, re-bedding angled ridge tiles and resolving rainwater ingress on traditional East Yorkshire pantile roofs.',
    scope: 'Clay pantiles & ridges',
    tags: ['Clay pantiles', 'Angled ridges'],
    image: pantileRoof,
    imageAlt: 'Traditional clay pantile roof tiles neatly aligned',
    objectPosition: 'center center',
  },
];

export const FEATURED_TRADE_PANELS = ROOFING_SERVICES.filter((s) =>
  ['re-roofs', 'roof-repairs', 'slate-work', 'lead-work', 'pointing-chimney', 'pantile-repairs'].includes(s.id)
);

export const GALLERY_FALLBACK_IMAGES = {
  chimneyBrickwork,
  yorkStoneExterior,
};
