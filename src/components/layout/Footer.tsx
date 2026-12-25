import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { NAV_ITEMS, type NavItem } from '../../data/navigation';
import { ROOFING_SERVICES } from '../../data/services';
import { Container } from '../common/Container';
import './Footer.css';

interface FooterProps {
  onNavigate: (route: 'home' | 'projects', sectionHref?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    if (item.route === 'projects') onNavigate('projects');
    else onNavigate('home', item.href);
  };

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__brand-bar">
          <div>
            <div className="site-footer__wordmark">{BUSINESS_INFO.name}</div>
            <div className="site-footer__subtitle">{BUSINESS_INFO.serviceAreaShort}</div>
          </div>
          <div className="site-footer__proof-pill">
            {BUSINESS_INFO.proof.nextdoorReviews} Nextdoor Reviews &middot;{' '}
            {BUSINESS_INFO.proof.award}
          </div>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h3 className="site-footer__heading">Navigation</h3>
            <ul className="site-footer__list">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="site-footer__link"
                    onClick={(e) => handleLink(e, item)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Services</h3>
            <ul className="site-footer__list">
              {ROOFING_SERVICES.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <a
                    href="#services"
                    className="site-footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('home', '#services');
                    }}
                  >
                    {svc.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Contact</h3>
            <div className="site-footer__contact-list">
              <div className="site-footer__contact-item">
                <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.serviceAreaShort}</span>
              </div>
              <a href={BUSINESS_INFO.phoneHref} className="site-footer__contact-link">
                <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <a href={BUSINESS_INFO.emailHref} className="site-footer__contact-link">
                <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <span>
              &copy; {currentYear} {BUSINESS_INFO.legalName}. All rights reserved.
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>Company No. {BUSINESS_INFO.companyNumber}</span>
          </div>
          <div className="site-footer__demo-note">
            Demo images shown will be replaced with Mike Ledger&apos;s real job photos in the final website.
          </div>
        </div>
      </Container>
    </footer>
  );
};
