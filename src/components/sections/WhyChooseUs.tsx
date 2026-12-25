import React from 'react';
import { WHY_CHOOSE_PILLARS } from '../../data/business';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './WhyChooseUs.css';

export const WhyChooseUs: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="why-choose" className="section section--slate why-choose">
      <Container>
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading
            eyebrow="Why Homeowners Choose Mike"
            title="Straightforward roofing advice and tidy work."
            subtitle="Local homeowners across Hessle and Hull come back to MJL Roofing Services for clear communication, honest invoicing and dependable repairs."
            light
          />

          <div className="why-choose__columns">
            {WHY_CHOOSE_PILLARS.map((pillar) => (
              <article key={pillar.number} className="why-choose__col">
                <span className="why-choose__numeral serif-numeral">{pillar.number}</span>
                <h3 className="why-choose__title">{pillar.title}</h3>
                <p className="why-choose__desc">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
