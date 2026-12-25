import React, { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { ROOFING_SERVICES } from '../../data/services';
import { scrollToSection } from '../../utils/scroll';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './Services.css';

export const Services: React.FC = () => {
  const [activePanel, setActivePanel] = useState<number>(0);
  const { ref, isVisible } = useReveal();

  return (
    <section id="services" className="section section--white services-section">
      <Container>
        <SectionHeading
          eyebrow="Roofing Services"
          title="Crafted across every roof detail."
          subtitle="From full slate re-roofs and chimney repointing to felt roofs, lead work, fascias and pantile repairs across Hessle, Hull and East Yorkshire."
        />

        <div
          ref={ref}
          className={`trade-panels reveal ${isVisible ? 'is-visible' : ''}`}
          role="region"
          aria-label="Roofing services showcase"
        >
          {ROOFING_SERVICES.map((service, index) => {
            const isActive = index === activePanel;
            return (
              <div
                key={service.id}
                className={`trade-panel ${isActive ? 'is-active' : ''}`}
                onMouseEnter={() => setActivePanel(index)}
                onFocus={() => setActivePanel(index)}
              >
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="trade-panel__img"
                  style={{ objectPosition: service.objectPosition || 'center center' }}
                />
                <div className="trade-panel__scrim" aria-hidden="true" />

                <button
                  type="button"
                  className="trade-panel__trigger"
                  onClick={() => setActivePanel(index)}
                  aria-expanded={isActive}
                  aria-label={`${service.number} ${service.title}`}
                />

                <div className="trade-panel__closed-label" aria-hidden={isActive}>
                  <span className="trade-panel__closed-title">{service.title}</span>
                  <span className="trade-panel__closed-num">{service.number}</span>
                </div>

                <div className="trade-panel__mobile-bar">
                  <span className="trade-panel__mobile-num">{service.number}</span>
                  <span className="trade-panel__mobile-title">{service.title}</span>
                  <ChevronDown
                    size={16}
                    strokeWidth={1.6}
                    className={`trade-panel__mobile-chevron ${isActive ? 'is-open' : ''}`}
                    aria-hidden="true"
                  />
                </div>

                <div className="trade-panel__content" aria-hidden={!isActive}>
                  <span className="trade-panel__num">{service.number}</span>
                  <h3 className="trade-panel__title">{service.title}</h3>
                  <p className="trade-panel__desc">{service.description}</p>

                  <ul className="trade-panel__tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="trade-panel__link"
                    tabIndex={isActive ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#contact');
                    }}
                  >
                    <span>Request a Quote</span>
                    <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
