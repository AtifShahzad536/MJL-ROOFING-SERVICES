import React from 'react';
import { Info } from 'lucide-react';
import { WORK_DISCLAIMER } from '../../data/images';
import roof1 from '../../assets/images/hero/roof-1.jpg';
import roof2 from '../../assets/images/hero/roof-2.jpg';
import slateRoofTiles from '../../assets/images/sections/slate-roof-tiles.jpg';
import chimneyRepointing from '../../assets/images/work/chimney-repointing.jpg';
import pantileRoof from '../../assets/images/work/pantile-roof.jpg';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './WorkGallery.css';

interface GalleryWorkItem {
  id: string;
  category: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
  objectPosition?: string;
  layout: 'large' | 'small' | 'equal';
}

const GALLERY_ITEMS: GalleryWorkItem[] = [
  {
    id: 'slate-reroofs',
    category: 'Re Roofs',
    title: 'Complete slate re-roofs',
    caption: 'New laths, breathable felt, ridge tiles and reused York stone copings.',
    src: '/images/hero/hero-1-slate-roofer.webp',
    alt: 'Roofer working on a complete slate re-roof and guttering installation',
    objectPosition: 'center center',
    layout: 'large',
  },
  {
    id: 'slate-work',
    category: 'Slate Work',
    title: 'Pitched slate repairs',
    caption: 'Replacing slipped or cracked slates cleanly.',
    src: slateRoofTiles,
    alt: 'Traditional pitched slate roof tiles and ridge detailing',
    objectPosition: 'center center',
    layout: 'small',
  },
  {
    id: 'pantile-roofs',
    category: 'Pantile Repairs',
    title: 'Clay pantiles & junctions',
    caption: 'Stopping leaks where flat roofs meet pantile pitches.',
    src: pantileRoof,
    alt: 'Clay pantile roof tiles neatly aligned',
    objectPosition: 'center center',
    layout: 'small',
  },
  {
    id: 'chimney-repointing',
    category: 'Chimneys & Pointing',
    title: 'Chimney repointing & pots',
    caption: 'Repointing weathered brickwork and refitting chimney pots.',
    src: chimneyRepointing,
    alt: 'Close-up of brickwork and mortar pointing',
    objectPosition: 'center center',
    layout: 'equal',
  },
  {
    id: 'lead-flashings',
    category: 'Lead Work',
    title: 'Lead flashings & valleys',
    caption: 'Weatherproof leadwork around chimneys, bays and abutments.',
    src: roof2,
    alt: 'Roof tiles, chimney abutment and lead flashing detail',
    objectPosition: 'center center',
    layout: 'equal',
  },
  {
    id: 'fascias-guttering',
    category: 'Roofline',
    title: 'Fascias, soffits & guttering',
    caption: 'Renewing rainwater goods, ridges and roof edges.',
    src: roof1,
    alt: 'Pitched roof, ridge tiles, fascias and chimney stack',
    objectPosition: 'center center',
    layout: 'equal',
  },
];

export const WorkGallery: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="types-of-work" className="section section--white work-gallery">
      <Container>
        <SectionHeading
          eyebrow="Types of Roofing Work"
          title="Craftsmanship across every roof detail."
          subtitle="From slate re-roofs and clay pantile repairs to chimney pointing, lead work and rainwater guttering."
        />

        <div ref={ref} className={`gallery-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`gallery-item gallery-item--${item.layout}`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                className="gallery-item__img"
                style={{ objectPosition: item.objectPosition || 'center center' }}
              />
              <figcaption className="gallery-item__overlay">
                <span className="gallery-item__category">{item.category}</span>
                <h3 className="gallery-item__title">{item.title}</h3>
                <p className="gallery-item__desc">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="work-gallery__note" role="note">
          <Info size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>{WORK_DISCLAIMER}</span>
        </div>
      </Container>
    </section>
  );
};
