import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import './MobileBottomBar.css';

interface MobileBottomBarProps {
  onNavigateContact: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({ onNavigateContact }) => {
  return (
    <div className="mobile-bottom-bar" role="region" aria-label="Quick contact actions">
      <a
        href={BUSINESS_INFO.phoneHref}
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--call"
      >
        <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Call Mike</span>
      </a>
      <a
        href={BUSINESS_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--whatsapp"
      >
        <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#contact"
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--quote"
        onClick={(e) => {
          e.preventDefault();
          onNavigateContact();
        }}
      >
        <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Get Quote</span>
      </a>
    </div>
  );
};
