import React from 'react';
import { Phone, ArrowRight, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { INTRO_STICKY_IMAGE } from '../../data/images';
import { scrollToSection } from '../../utils/scroll';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import './Introduction.css';

const INTRO_POINTS = [
  'Many years of hands-on roofing experience across Hull and East Yorkshire',
  'Direct communication with Mike Ledger from inspection to completion',
  'Honest advice, clear written quotes and tidy working habits',
  '29 out of 29 Nextdoor reviews and Neighbourhood Favourite in 14 neighbourhoods',
];

export const Introduction: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="introduction" className="section section--stone introduction">
      <Container>
        <div ref={ref} className={`introduction__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {/* Left Sticky Roofing Image */}
          <div className="introduction__media-col">
            <div className="introduction__media-sticky">
              <div className="introduction__frame">
                <img
                  src={INTRO_STICKY_IMAGE.src}
                  alt={INTRO_STICKY_IMAGE.alt}
                  loading="eager"
                  decoding="async"
                  style={{ objectPosition: INTRO_STICKY_IMAGE.objectPosition }}
                />
              </div>
              <div className="introduction__caption">
                <span>MJL Roofing Services &middot; Hessle, East Riding of Yorkshire</span>
              </div>
            </div>
          </div>

          {/* Right Editorial Content */}
          <div className="introduction__content">
            <span className="eyebrow">Hessle, Hull &amp; East Yorkshire</span>
            <h1 className="introduction__title">
              A trusted local roofer for Hessle, Hull and East Yorkshire.
            </h1>

            <p className="lead-text introduction__lead">
              Re roofs, roof repairs, slate work, lead work, fascias, soffits and guttering by
              Mike Ledger and MJL Roofing Services.
            </p>

            <p className="introduction__body">
              Mike is an experienced, reliable local roofer covering all aspects of domestic
              roofing across Hessle, Hull, Kirk Ella and surrounding East Yorkshire. From full
              re-roofs and chimney repointing to tracking down stubborn leaks on pantile and flat
              roof junctions, every job is approached with honest advice, clear communication and
              tidy work.
            </p>

            <div className="introduction__trust-line">
              {BUSINESS_INFO.proof.nextdoorReviews} Nextdoor reviews &middot; Neighbourhood
              Favourite in {BUSINESS_INFO.proof.neighbourhoods} neighbourhoods
            </div>

            <ul className="introduction__checklist">
              {INTRO_POINTS.map((point) => (
                <li key={point} className="introduction__checklist-item">
                  <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="introduction__actions">
              <Button
                variant="clay"
                size="lg"
                href="#contact"
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
              >
                <span>Request a Quote</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Button>
              <Button variant="secondary" size="lg" href={BUSINESS_INFO.phoneHref}>
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Call Mike &middot; {BUSINESS_INFO.phone}</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
