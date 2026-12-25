import React from 'react';
import { Phone, MessageCircle, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { Button } from '../common/Button';
import { QuoteForm } from '../forms/QuoteForm';
import './ContactSection.css';

export const ContactSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="contact" className="section section--stone contact-section">
      <Container>
        <div ref={ref} className={`contact-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="contact-info">
            <SectionHeading
              eyebrow="Request a Quote"
              title="Speak with Mike Ledger about your roof."
              subtitle="Whether you need a roof repair, chimney repointing, new fascias and guttering, or a full re-roof in Hessle, Hull or East Yorkshire."
            />

            <div className="contact-direct-actions">
              <Button variant="primary" size="lg" href={BUSINESS_INFO.phoneHref}>
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phone}</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href={BUSINESS_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>WhatsApp Mike</span>
              </Button>
            </div>

            <div className="contact-details">
              <a href={BUSINESS_INFO.phoneHref} className="contact-detail-card">
                <Phone size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Phone</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.phone}</span>
                </div>
              </a>

              <a href={BUSINESS_INFO.emailHref} className="contact-detail-card">
                <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Email</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.email}</span>
                </div>
              </a>

              <div className="contact-detail-card">
                <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Based In</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.base}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-col">
            <QuoteForm />
          </div>
        </div>
      </Container>
    </section>
  );
};
