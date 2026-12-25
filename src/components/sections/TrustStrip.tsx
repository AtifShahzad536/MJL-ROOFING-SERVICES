import React from 'react';
import { Award, Star, MapPin, MessageSquareQuote, ShieldCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { Container } from '../common/Container';
import './TrustStrip.css';

export const TrustStrip: React.FC = () => {
  const items = [
    {
      icon: Star,
      value: `${BUSINESS_INFO.proof.nextdoorReviews} Nextdoor`,
      label: 'Positive reviews',
    },
    {
      icon: ShieldCheck,
      value: `${BUSINESS_INFO.proof.neighbourhoods} Neighbourhoods`,
      label: 'Neighbourhood Favourite',
    },
    {
      icon: Award,
      value: '2026 Fave Award',
      label: 'Nextdoor winner',
    },
    {
      icon: MapPin,
      value: 'Hessle & Hull',
      label: 'East Yorkshire',
    },
    {
      icon: MessageSquareQuote,
      value: 'Mike Ledger',
      label: 'Experienced local roofer',
    },
  ];

  return (
    <section className="trust-band" aria-label="Verified Nextdoor reputation">
      <Container>
        <div className="trust-strip">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.value} className="trust-strip__item">
                <Icon size={17} strokeWidth={1.6} className="trust-strip__icon" aria-hidden="true" />
                <div className="trust-strip__text">
                  <span className="trust-strip__value">{item.value}</span>
                  <span className="trust-strip__label">{item.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
