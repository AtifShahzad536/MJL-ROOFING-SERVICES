import React, { useEffect } from 'react';
import { X, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { NAV_ITEMS, type NavItem } from '../../data/navigation';
import { Button } from '../common/Button';
import './MobileMenu.css';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: 'home' | 'projects', sectionHref?: string) => void;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose, onNavigate }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    onClose();
    setTimeout(() => {
      if (item.route === 'projects') {
        onNavigate('projects');
      } else {
        onNavigate('home', item.href);
      }
    }, 100);
  };

  return (
    <div className="mobile-menu-backdrop" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div className="mobile-menu-overlay" onClick={onClose} />
      <div className="mobile-menu-drawer">
        <div className="mobile-menu-drawer__header">
          <div>
            <div className="mobile-menu-drawer__wordmark">{BUSINESS_INFO.name}</div>
            <div className="mobile-menu-drawer__subtitle">{BUSINESS_INFO.subtitle}</div>
          </div>
          <button
            type="button"
            className="mobile-menu-drawer__close"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={22} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav className="mobile-menu-drawer__nav" aria-label="Mobile menu">
          <ul className="mobile-menu-drawer__list">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-menu-drawer__link"
                  onClick={(e) => handleLink(e, item)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-menu-drawer__footer">
          <Button
            variant="clay"
            fullWidth
            href="#contact"
            onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
              e.preventDefault();
              onClose();
              setTimeout(() => onNavigate('home', '#contact'), 100);
            }}
          >
            Request a Quote
          </Button>

          <div className="mobile-menu-drawer__contacts">
            <a href={BUSINESS_INFO.phoneHref} className="mobile-menu-drawer__contact-row">
              <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{BUSINESS_INFO.phone}</span>
            </a>
            <a href={BUSINESS_INFO.emailHref} className="mobile-menu-drawer__contact-row">
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{BUSINESS_INFO.email}</span>
            </a>
            <div className="mobile-menu-drawer__contact-row">
              <MapPin size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>{BUSINESS_INFO.base}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
