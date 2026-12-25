import React, { useState } from 'react';
import { ArrowLeft, Check, Info } from 'lucide-react';
import { VERIFIED_WORK_STORIES, WORK_DISCLAIMER } from '../data/images';
import { HeroSlider } from '../components/sections/HeroSlider';
import { TrustStrip } from '../components/sections/TrustStrip';
import { ContactSection } from '../components/sections/ContactSection';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import './ProjectsPage.css';

interface ProjectsPageProps {
  onBackHome: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onBackHome }) => {
  const [selectedId, setSelectedId] = useState<string>(VERIFIED_WORK_STORIES[0].id);

  const activeStory =
    VERIFIED_WORK_STORIES.find((s) => s.id === selectedId) ?? VERIFIED_WORK_STORIES[0];

  return (
    <div className="projects-page">
      {/* Separate Heavy Presentation Hero Slider (Zero Text) */}
      <HeroSlider />

      {/* Nextdoor Trust Strip */}
      <TrustStrip />

      <section className="section projects-page-intro">
        <Container>
          <div className="projects-page-intro__top">
            <button type="button" className="projects-back-link" onClick={onBackHome}>
              <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>Back to Homepage</span>
            </button>
          </div>

          <SectionHeading
            eyebrow="Recent Roofing Projects"
            title="Verified re-roofs, pantile repairs and chimney work."
            subtitle="Recent roofing jobs completed across Hessle, Hull, Kirk Ella and surrounding East Yorkshire."
          />

          <div className="projects-disclaimer" role="note">
            <Info size={15} strokeWidth={1.6} aria-hidden="true" />
            <span>{WORK_DISCLAIMER}</span>
          </div>
        </Container>
      </section>

      <section className="section projects-showcase">
        <Container>
          <div className="projects-layout">
            <aside className="projects-sticky-col">
              <div className="projects-sticky-panel">
                <span className="projects-sticky-eyebrow">{activeStory.tag}</span>
                <h3 className="projects-sticky-title">{activeStory.title}</h3>
                <span className="projects-sticky-area">{activeStory.area}</span>
                <p className="projects-sticky-desc">{activeStory.summary}</p>

                <div className="projects-sticky-services">
                  <span className="projects-sticky-label">Services Carried Out</span>
                  <ul className="projects-sticky-tags">
                    {activeStory.servicesUsed.map((svc) => (
                      <li key={svc}>{svc}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </aside>

            <div className="projects-stories">
              {VERIFIED_WORK_STORIES.map((story) => (
                <article
                  key={story.id}
                  className={`project-case ${selectedId === story.id ? 'is-selected' : ''}`}
                  onMouseEnter={() => setSelectedId(story.id)}
                  onClick={() => setSelectedId(story.id)}
                >
                  <div className="project-case__header">
                    <span className="project-case__tag">{story.tag}</span>
                    <h3 className="project-case__title">{story.title}</h3>
                    <span className="project-case__area">{story.area}</span>
                  </div>

                  <div className="project-case__photos">
                    <figure className="project-case__photo">
                      <img
                        src={story.beforeImage.src}
                        alt={story.beforeImage.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: story.beforeImage.objectPosition }}
                      />
                      <figcaption className="project-case__badge">Before / Inspection</figcaption>
                    </figure>
                    <figure className="project-case__photo">
                      <img
                        src={story.afterImage.src}
                        alt={story.afterImage.alt}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: story.afterImage.objectPosition }}
                      />
                      <figcaption className="project-case__badge project-case__badge--after">
                        Completed Work
                      </figcaption>
                    </figure>
                  </div>

                  <p className="project-case__summary">{story.summary}</p>

                  <ul className="project-case__checklist">
                    {story.details.map((item) => (
                      <li key={item}>
                        <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContactSection />
    </div>
  );
};
