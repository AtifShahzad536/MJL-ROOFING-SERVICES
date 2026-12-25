import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import roof1 from '../../assets/images/hero/roof-1.jpg';
import roof2 from '../../assets/images/hero/roof-2.jpg';
import pantileRoof from '../../assets/images/work/pantile-roof.jpg';
import slateRoofTiles from '../../assets/images/sections/slate-roof-tiles.jpg';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import './AreasCovered.css';

const STOP_IMAGES: Record<string, string> = {
  hessle: '/images/hero/hero-1-slate-roofer.webp',
  hull: roof1,
  'kirk-ella': pantileRoof,
  'east-yorkshire': slateRoofTiles,
};

export const AreasCovered: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('hessle');
  const { ref, isVisible } = useReveal();

  return (
    <section id="areas" className="areas-journey-section">
      <img
        src="/images/hero/hero-2-brick-terrace.webp"
        alt="Residential street and slate roofs in East Yorkshire"
        loading="lazy"
        decoding="async"
        className="areas-journey-bg"
      />
      <div className="areas-journey-scrim" aria-hidden="true" />

      <Container className="areas-journey-container">
        <div ref={ref} className={`areas-journey-inner reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="areas-journey-header">
            <span className="areas-journey-eyebrow">Service Areas</span>
            <h2 className="areas-journey-title">
              One local roofer, across Hessle, Hull and East Yorkshire.
            </h2>
            <p className="areas-journey-subtitle">
              Based in Hessle, covering Hull, Kirk Ella and surrounding East Yorkshire so Mike can
              inspect roofs promptly and oversee work directly.
            </p>
          </div>

          <div className="street-route" role="region" aria-label="East Yorkshire service route">
            <div className="street-route__line" aria-hidden="true" />

            <div className="street-route__stops">
              {BUSINESS_INFO.areas.locations.map((loc, idx) => {
                const isActive = activeId === loc.id;
                const alignClass =
                  idx === 0
                    ? 'street-stop--align-left'
                    : idx === BUSINESS_INFO.areas.locations.length - 1
                    ? 'street-stop--align-right'
                    : '';

                return (
                  <div
                    key={loc.id}
                    className={`street-stop ${loc.isBase ? 'street-stop--base' : ''} ${
                      isActive ? 'is-active' : ''
                    } ${alignClass}`}
                    onMouseEnter={() => setActiveId(loc.id)}
                  >
                    <div className="street-stop__card" aria-hidden={!isActive}>
                      <img
                        src={STOP_IMAGES[loc.id] || roof2}
                        alt={`${loc.name} — ${loc.subtitle}`}
                        loading="lazy"
                        decoding="async"
                        className="street-stop__card-img"
                      />
                      <div className="street-stop__card-body">
                        <span className="street-stop__card-title">{loc.name}</span>
                        <p className="street-stop__card-caption">{loc.caption}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="street-stop__btn"
                      onClick={() => setActiveId(loc.id)}
                      aria-expanded={isActive}
                    >
                      <span className="street-stop__dot" aria-hidden="true" />
                      <span className="street-stop__meta">
                        <span className="street-stop__name">
                          {loc.name}
                          {loc.isBase && <span className="street-stop__base-tag">Base</span>}
                        </span>
                        <span className="street-stop__sub">{loc.subtitle}</span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="areas-journey-footer">
            <p className="areas-journey-note">{BUSINESS_INFO.areas.note}</p>
            <div className="areas-journey-cta">
              <span className="areas-journey-cta__label">Not sure about your street?</span>
              <Button variant="clay" href={BUSINESS_INFO.phoneHref} className="areas-journey-cta__btn">
                <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Call Mike &middot; {BUSINESS_INFO.phone}</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
