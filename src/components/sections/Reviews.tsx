import React from 'react';
import { Award, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { NEXTDOOR_REVIEWS } from '../../data/reviews';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { RatingStars } from '../common/RatingStars';
import './Reviews.css';

export const Reviews: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="reviews" className="section section--stone reviews-section">
      <Container>
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="reviews-layout">
            <aside className="reviews-summary" aria-label="Nextdoor reputation summary">
              <div className="reviews-summary__badge">
                <Award size={16} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.proof.award}</span>
              </div>

              <div className="reviews-summary__score-row">
                <span className="reviews-summary__score serif-numeral">
                  {BUSINESS_INFO.proof.nextdoorCount}
                </span>
                <span className="reviews-summary__scale">
                  / {BUSINESS_INFO.proof.nextdoorCount}
                </span>
              </div>

              <RatingStars rating={5} size={18} color="#9C4535" />

              <p className="reviews-summary__count">
                <strong>29 out of 29 Nextdoor reviews</strong> from local homeowners across Hull,
                Hessle and Kirk Ella.
              </p>

              <div className="reviews-summary__metrics">
                <div className="reviews-metric">
                  <span className="reviews-metric__value serif-numeral">
                    {BUSINESS_INFO.proof.neighbourhoods}
                  </span>
                  <span className="reviews-metric__label">Neighbourhood Favourite</span>
                </div>
                <div className="reviews-metric">
                  <span className="reviews-metric__value serif-numeral">2026</span>
                  <span className="reviews-metric__label">Nextdoor Fave Award</span>
                </div>
              </div>

              <div className="reviews-summary__foot">
                <ShieldCheck size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>Verified Nextdoor local reputation</span>
              </div>
            </aside>

            <div className="reviews-themes">
              <SectionHeading
                eyebrow="Local Reviews"
                title="Recommended by neighbours across Hull and Hessle."
                subtitle="Themes and comments shared by local homeowners on Nextdoor."
              />

              <div className="reviews-rows">
                {NEXTDOOR_REVIEWS.map((row) => (
                  <article key={row.id} className="review-row">
                    <div className="review-row__num serif-numeral">{row.number}</div>
                    <div className="review-row__body">
                      <div className="review-row__top">
                        <span className="review-row__tag">{row.theme}</span>
                        <RatingStars rating={5} size={14} color="#9C4535" />
                      </div>
                      <blockquote className="review-row__quote">{row.quote}</blockquote>
                      <p className="review-row__source">{row.source}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
