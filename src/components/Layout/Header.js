import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Header.css';

const Header = () => {
  const { t, i18n } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('ko');

  const changeLanguage = (lang) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="logo">
          <Link to="/">
            <img src="/assets/ellastar-logo.png" alt="ELLASTAR" />
          </Link>
        </div>

        <button className="mobile-menu-btn" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`main-nav ${isMenuOpen ? 'active' : ''}`}>
          <ul>
            <li><Link to="/">{t('nav.home')}</Link></li>
            <li className="dropdown">
              <Link to="/innovation">{t('nav.innovation')}</Link>
              <ul className="dropdown-menu">
                <li><Link to="/innovation/ellastar">ELLASTAR</Link></li>
                <li><Link to="/innovation/garuda">GARUDA</Link></li>
                <li><Link to="/innovation/t2f">T2F ISO</Link></li>
                <li><Link to="/innovation/accessory">Accessory</Link></li>
              </ul>
            </li>
            <li className="dropdown">
              <Link to="/business">{t('nav.business')}</Link>
              <ul className="dropdown-menu">
                <li><Link to="/business/boutique">Boutique</Link></li>
                <li><Link to="/business/studio">Studio</Link></li>
                <li><Link to="/business/fitness">Fitness</Link></li>
                <li><Link to="/business/medical">Medical</Link></li>
              </ul>
            </li>
            <li><Link to="/support">{t('nav.support')}</Link></li>
            <li><Link to="/about">{t('nav.about')}</Link></li>
            <li><Link to="/contact">{t('nav.contact')}</Link></li>
            <li><Link to="/academy">{t('nav.academy')}</Link></li>
            <li><Link to="/events">{t('nav.events')}</Link></li>
            <li><Link to="/financing">{t('nav.financing')}</Link></li>
            <li><Link to="/partners">{t('nav.partners')}</Link></li>
          </ul>
        </nav>

        <div className="header-actions">
          <div className="language-selector">
            <button
              className={currentLang === 'ko' ? 'active' : ''}
              onClick={() => changeLanguage('ko')}
            >
              한국어
            </button>
            <button
              className={currentLang === 'en' ? 'active' : ''}
              onClick={() => changeLanguage('en')}
            >
              English
            </button>
            <button
              className={currentLang === 'ja' ? 'active' : ''}
              onClick={() => changeLanguage('ja')}
            >
              日本語
            </button>
          </div>
          <a href="https://instagram.com/ellastar" target="_blank" rel="noopener noreferrer" className="social-link">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
