import React from 'react';
import { ArrowRight, Info } from 'lucide-react';
import { VERIFIED_WORK_STORIES, WORK_DISCLAIMER } from '../../data/images';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import './RecentWork.css';

interface RecentWorkProps {
  onOpenProjects: () => void;
}

export const RecentWork: React.FC<RecentWorkProps> = ({ onOpenProjects }) => {
  const { ref, isVisible } = useReveal();
  const previewStories = VERIFIED_WORK_STORIES.slice(0, 2);

  return (
    <section id="recent-work" className="section section--stone recent-work">
      <Container>
        <div className="recent-work__header">
          <SectionHeading
            eyebrow="Recent Work"
            title="Completed roofing repairs and re-roofs."
            subtitle="Recent jobs shared on Nextdoor—from complete slate re-roofs with reused York stone copings to solving flat-to-pantile roof leaks."
          />
          <Button variant="secondary" onClick={onOpenProjects} className="recent-work__all-btn">
            <span>View Recent Work</span>
            <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
          </Button>
        </div>

        <div ref={ref} className={`work-stories reveal ${isVisible ? 'is-visible' : ''}`}>
          {previewStories.map((story) => (
            <article key={story.id} className="work-story">
              <div className="work-story__photos">
                <figure className="work-story__photo">
                  <img
                    src={story.beforeImage.src}
                    alt={story.beforeImage.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: story.beforeImage.objectPosition }}
                  />
                  <figcaption className="work-story__badge">Before / Inspection</figcaption>
                </figure>
                <figure className="work-story__photo">
                  <img
                    src={story.afterImage.src}
                    alt={story.afterImage.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: story.afterImage.objectPosition }}
                  />
                  <figcaption className="work-story__badge work-story__badge--after">
                    Completed Work
                  </figcaption>
                </figure>
              </div>

              <div className="work-story__body">
                <span className="work-story__tag">{story.tag}</span>
                <h3 className="work-story__title">{story.title}</h3>
                <p className="work-story__summary">{story.summary}</p>
                <ul className="work-story__services">
                  {story.servicesUsed.map((svc) => (
                    <li key={svc}>{svc}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div className="recent-work__note" role="note">
          <Info size={15} strokeWidth={1.6} aria-hidden="true" />
          <span>{WORK_DISCLAIMER}</span>
        </div>
      </Container>
    </section>
  );
};
