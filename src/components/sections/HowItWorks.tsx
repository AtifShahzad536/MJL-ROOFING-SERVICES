import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/business';
import roof1 from '../../assets/images/hero/roof-1.jpg';
import rooferWork from '../../assets/images/sections/roofer-work.jpg';
import slateRoofTiles from '../../assets/images/sections/slate-roof-tiles.jpg';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './HowItWorks.css';

const STAGE_IMAGES = [
  {
    src: '/images/hero/hero-2-brick-terrace.webp',
    alt: 'East Yorkshire style brick terrace homes for initial roofing enquiry',
    objectPosition: 'center center',
  },
  {
    src: rooferWork,
    alt: 'Mike Ledger inspecting a pitched residential roof on site',
    objectPosition: 'center 35%',
  },
  {
    src: slateRoofTiles,
    alt: 'Slate roof tiles and ridge line materials prepared for written quote',
    objectPosition: 'center center',
  },
  {
    src: roof1,
    alt: 'Finished watertight roof, ridge tiles and chimney stack',
    objectPosition: 'center center',
  },
];

export const HowItWorks: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const progressPercent = (activeIndex / (PROCESS_STEPS.length - 1)) * 100;

  return (
    <section id="process" className="section section--stone how-it-works">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A straightforward approach to every roof."
          subtitle="Clear steps from your first call or message to a tidy, watertight finish."
        />

        <div className="journey-layout">
          {/* Left Sticky Crossfading Image Panel */}
          <div className="journey-media-col">
            <div className="journey-media-sticky">
              <div className="journey-image-frame">
                {STAGE_IMAGES.map((img, idx) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`journey-image ${idx === activeIndex ? 'is-active' : ''}`}
                    style={{ objectPosition: img.objectPosition }}
                  />
                ))}
              </div>
              <div className="journey-progress-meta">
                <span className="journey-progress-step">
                  Step {activeIndex + 1} of {PROCESS_STEPS.length}
                </span>
                <span className="journey-progress-name">
                  {PROCESS_STEPS[activeIndex]?.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="journey-timeline" role="list" aria-label="Roofing process stages">
            <div className="journey-track" aria-hidden="true">
              <div
                className="journey-track__fill"
                style={{ transform: `scaleY(${progressPercent / 100})` }}
              />
            </div>

            {PROCESS_STEPS.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;

              return (
                <button
                  key={stage.step}
                  type="button"
                  role="listitem"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setActiveIndex(idx)}
                  className={`journey-step ${isActive ? 'is-active' : ''} ${
                    isPassed ? 'is-passed' : ''
                  }`}
                >
                  <span className="journey-step__num serif-numeral">{stage.step}</span>
                  <div className="journey-step__content">
                    <h3 className="journey-step__title">{stage.title}</h3>
                    <p className="journey-step__desc">{stage.description}</p>
                    <ul className="journey-step__tags">
                      {stage.tags.map((tag) => (
                        <li key={tag}>
                          <Check size={12} strokeWidth={2} aria-hidden="true" />
                          <span>{tag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
