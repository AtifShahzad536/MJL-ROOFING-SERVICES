import React, { useState } from 'react';
import { Menu, Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { NAV_ITEMS, type NavItem } from '../../data/navigation';
import { useScrollThreshold } from '../../hooks/useScrollPosition';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { TopBar } from './TopBar';
import { MobileMenu } from './MobileMenu';
import './Navbar.css';

interface NavbarProps {
  currentRoute: 'home' | 'projects';
  onNavigate: (route: 'home' | 'projects', sectionHref?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const isScrolled = useScrollThreshold(24);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, item: NavItem) => {
    e.preventDefault();
    if (item.route === 'projects') {
      onNavigate('projects');
    } else {
      onNavigate('home', item.href);
    }
  };

  return (
    <>
      <header className={`site-header ${isScrolled ? 'site-header--scrolled' : ''}`}>
        <TopBar />
        <div className="navbar">
          <Container className="navbar__inner">
            <a
              href="#top"
              className="navbar__brand"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', '#top');
              }}
            >
              <span className="navbar__wordmark">{BUSINESS_INFO.name}</span>
              <span className="navbar__subtitle">{BUSINESS_INFO.subtitle}</span>
            </a>

            <nav className="navbar__nav" aria-label="Main navigation">
              <ul className="navbar__list">
                {NAV_ITEMS.map((item) => {
                  const isActive = item.route === 'projects' && currentRoute === 'projects';
                  return (
                    <li key={item.href}>
                      <a
                        href={item.href}
                        className={`navbar__link nav-link-underline ${isActive ? 'is-active' : ''}`}
                        onClick={(e) => handleNavClick(e, item)}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="navbar__actions">
              <a href={BUSINESS_INFO.phoneHref} className="navbar__phone-cta">
                <Phone size={14} strokeWidth={1.75} aria-hidden="true" />
                <span>{BUSINESS_INFO.phone}</span>
              </a>
              <Button
                variant="clay"
                size="sm"
                href="#contact"
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  onNavigate('home', '#contact');
                }}
                className="navbar__cta"
              >
                Request a Quote
              </Button>

              <button
                type="button"
                className="navbar__menu-btn"
                onClick={() => setMenuOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={menuOpen}
              >
                <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </Container>
        </div>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} onNavigate={onNavigate} />
    </>
  );
};
