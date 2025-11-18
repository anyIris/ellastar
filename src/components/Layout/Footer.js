import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-grid">
          <div className="footer-section">
            <h3>ELLASTAR</h3>
            <p>One System To Rule Them All</p>
            <p>K-필라테스 운영 표준</p>
          </div>

          <div className="footer-section">
            <h4>{t('nav.innovation')}</h4>
            <ul>
              <li><Link to="/innovation/ellastar">ELLASTAR</Link></li>
              <li><Link to="/innovation/garuda">GARUDA</Link></li>
              <li><Link to="/innovation/t2f">T2F ISO</Link></li>
              <li><Link to="/innovation/accessory">Accessory</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>{t('nav.business')}</h4>
            <ul>
              <li><Link to="/business/boutique">Boutique</Link></li>
              <li><Link to="/business/studio">Studio</Link></li>
              <li><Link to="/business/fitness">Fitness</Link></li>
              <li><Link to="/business/medical">Medical</Link></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>{t('footer.contact')}</h4>
            <ul>
              <li>{t('footer.address')}</li>
              <li>+82-2-000-0000</li>
              <li>{t('footer.email')}</li>
              <li>{t('footer.hours')}</li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>{t('footer.social')}</h4>
            <div className="social-links">
              <a href="https://instagram.com/ellastar" target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
              <a href="https://facebook.com/ellastar" target="_blank" rel="noopener noreferrer">
                Facebook
              </a>
              <a href="https://youtube.com/ellastar" target="_blank" rel="noopener noreferrer">
                YouTube
              </a>
            </div>
            <div className="messaging-links">
              <a href="https://kakao.com" target="_blank" rel="noopener noreferrer">
                KakaoTalk
              </a>
              <a href="https://wa.me" target="_blank" rel="noopener noreferrer">
                WhatsApp
              </a>
              <a href="https://wechat.com" target="_blank" rel="noopener noreferrer">
                WeChat
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; 2025 ELLASTAR. All rights reserved.</p>
          <div className="footer-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
